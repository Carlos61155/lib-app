import { Prisma } from "../generated/prisma/client";
import { prisma } from "../database";
import {
  CreateLoanSchema,
  RenewLoanSchema,
  ReturnLoanSchema,
} from "./loan.schemas";
import { WaitlistService } from "../waitlist/waitlist.service";
import {
  SearchOverdueLoansSchema,
  SearchOngoingLoansSchema,
  UpdateLoanDueDateSchema,
} from "../loan/due-date.schemas";

function startOfToday(): Date {
  const now = new Date();

  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function isDatabaseError(error: unknown): error is { code: string } {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string"
  );
}

function parseLocalDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addCalendarMonths(date: Date, months: number): Date {
  const result = new Date(date);
  const originalDay = result.getDate();

  result.setDate(1);
  result.setMonth(result.getMonth() + months);

  const lastDayOfTargetMonth = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0,
  ).getDate();

  result.setDate(Math.min(originalDay, lastDayOfTargetMonth));
  return result;
}

function localDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export class LoanService {
  private readonly waitlistService = new WaitlistService();

  async renewCopy(input: unknown, librarianId: string) {
    const parsed = RenewLoanSchema.safeParse(input);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(issue?.message ?? "LOAN_RENEWAL_INPUT_INVALID");
    }

    const { inventoryCode } = parsed.data;
    const today = startOfToday();
    return prisma.$transaction(
      async (tx) => {
        const loan = await tx.loan.findFirst({
          where: { copy: { inventoryCode }, status: "IN_PROGRESS" },
          select: {
            id: true,
            loanDate: true,
            dueDate: true,
            renewalCount: true,
            studentId: true,
            professorId: true,
            copyId: true,
            copy: {
              select: {
                status: true,
                bookId: true,
                inventoryCode: true,
                book: { select: { title: true } },
              },
            },
            student: {
              select: {
                isActive: true,
                registrationNumber: true,
                person: { select: { name: true, email: true } },
              },
            },
            professor: {
              select: {
                isActive: true,
                registrationNumber: true,
                person: { select: { name: true, email: true } },
              },
            },
          },
        });
        if (!loan) {
          const copy = await tx.copy.findUnique({
            where: { inventoryCode },
            select: { id: true },
          });
          if (!copy) throw new Error("LOAN_COPY_NOT_FOUND");
          throw new Error("LOAN_NOT_IN_PROGRESS");
        }
        if (loan.copy.status !== "LOANED")
          throw new Error("LOAN_COPY_STATUS_INVALID");
        if (localDay(loan.dueDate) < today)
          throw new Error("LOAN_OVERDUE_CANNOT_RENEW");

        const readerType = loan.studentId ? "STUDENT" : "PROFESSOR";
        const readerId = loan.studentId ?? loan.professorId;
        const reader = loan.student ?? loan.professor;
        if (!readerId || !reader) throw new Error("LOAN_READER_NOT_FOUND");
        if (!reader.isActive) throw new Error("LOAN_READER_BLOCKED");

        const readerFilter =
          readerType === "STUDENT"
            ? { studentId: readerId }
            : { professorId: readerId };
        const [activeBlock, overdueLoan, rule, waitingEntry] =
          await Promise.all([
            tx.readerBlock.findFirst({
              where: { ...readerFilter, unblockedAt: null },
              select: { id: true },
            }),
            tx.loan.findFirst({
              where: {
                ...readerFilter,
                status: "IN_PROGRESS",
                dueDate: { lt: today },
              },
              select: { id: true },
            }),
            tx.loanRule.findUnique({
              where: { profile: readerType },
              select: { maxRenewals: true, renewalPeriodDays: true },
            }),
            tx.bookWaitlistEntry.findFirst({
              where: {
                bookId: loan.copy.bookId,
                status: { in: ["WAITING", "RESERVED"] },
              },
              select: { id: true },
            }),
          ]);
        if (activeBlock || overdueLoan) throw new Error("LOAN_READER_BLOCKED");
        if (!rule) throw new Error("LOAN_RULE_NOT_FOUND");
        if (loan.renewalCount >= rule.maxRenewals)
          throw new Error("LOAN_RENEWAL_LIMIT_REACHED");
        if (waitingEntry) throw new Error("LOAN_BOOK_HAS_WAITLIST");

        const previousDueDate = loan.dueDate;
        const newDueDate = addDays(
          localDay(previousDueDate),
          rule.renewalPeriodDays,
        );
        const renewedAt = new Date();
        const updated = await tx.loan.updateMany({
          where: {
            id: loan.id,
            status: "IN_PROGRESS",
            dueDate: previousDueDate,
            renewalCount: loan.renewalCount,
          },
          data: { dueDate: newDueDate, renewalCount: { increment: 1 } },
        });
        if (updated.count !== 1) throw new Error("LOAN_NOT_IN_PROGRESS");

        await tx.loanRenewal.create({
          data: {
            loanId: loan.id,
            librarianId,
            previousDueDate,
            newDueDate,
            renewedAt,
          },
        });
        await tx.loanNotification.updateMany({
          where: {
            loanId: loan.id,
            dueDate: previousDueDate,
            status: "PENDING",
          },
          data: {
            status: "UNDELIVERED",
            failureReason:
              "Empréstimo renovado; avisos da data anterior substituídos.",
          },
        });
        await tx.loanNotification.upsert({
          where: {
            loanId_dueDate_type: {
              loanId: loan.id,
              dueDate: newDueDate,
              type: "DUE_SOON",
            },
          },
          create: {
            loanId: loan.id,
            dueDate: newDueDate,
            type: "DUE_SOON",
            recipient: reader.person.email,
            status: "PENDING",
          },
          update: {},
        });

        return {
          loanId: loan.id,
          inventoryCode: loan.copy.inventoryCode,
          bookTitle: loan.copy.book.title,
          reader: {
            name: reader.person.name,
            type: readerType,
            registrationNumber: reader.registrationNumber,
          },
          previousDueDate,
          newDueDate,
          renewalCount: loan.renewalCount + 1,
          renewedAt,
          copyStatus: loan.copy.status,
        };
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
  }

  async returnCopy(input: unknown, librarianId: string) {
    const parsed = ReturnLoanSchema.safeParse(input);
    if (!parsed.success)
      throw new Error(
        parsed.error.issues[0]?.message ?? "LOAN_RETURN_INPUT_INVALID",
      );
    const inventoryCode = parsed.data.inventoryCode;
    let notificationEntryId: string | null = null;
    const result = await prisma.$transaction(
      async (tx) => {
        const loan = await tx.loan.findFirst({
          where: { status: "IN_PROGRESS", copy: { inventoryCode } },
          select: {
            id: true,
            dueDate: true,
            copyId: true,
            studentId: true,
            professorId: true,
            blockingDaysPerOverdueDayAtLoan: true,
            copy: {
              select: {
                bookId: true,
                status: true,
                conservationCondition: true,
              },
            },
          },
        });
        if (!loan) {
          const copy = await tx.copy.findUnique({
            where: { inventoryCode },
            select: { id: true },
          });
          if (!copy) throw new Error("LOAN_COPY_NOT_FOUND");
          throw new Error("LOAN_NOT_IN_PROGRESS");
        }
        if (loan.copy.status !== "LOANED")
          throw new Error("LOAN_COPY_STATUS_INVALID");
        const returnedAt = new Date();
        const today = localDay(returnedAt);
        const due = localDay(loan.dueDate);
        const overdueDays = Math.max(
          0,
          Math.floor((today.getTime() - due.getTime()) / 86400000),
        );
        const penaltyDays = overdueDays * loan.blockingDaysPerOverdueDayAtLoan;
        const readerFilter = loan.studentId
          ? { studentId: loan.studentId }
          : loan.professorId
            ? { professorId: loan.professorId }
            : null;
        if (!readerFilter) throw new Error("LOAN_READER_NOT_FOUND");
        const updated = await tx.loan.updateMany({
          where: { id: loan.id, status: "IN_PROGRESS" },
          data: {
            status: "RETURNED",
            returnedAt,
            returnedByLibrarianId: librarianId,
            overdueDays,
            penaltyDays,
          },
        });
        if (updated.count !== 1) throw new Error("LOAN_NOT_IN_PROGRESS");
        if (overdueDays > 0) {
          const activeBlock = await tx.readerBlock.findFirst({
            where: { ...readerFilter, unblockedAt: null },
            select: { id: true },
          });
          if (!activeBlock) {
            await tx.readerBlock.create({
              data: {
                ...readerFilter,
                source: "OVERDUE",
                blockedAt: returnedAt,
                reason: `Atraso de ${overdueDays} dia(s); penalidade de ${penaltyDays} dia(s) de bloqueio.`,
              },
            });
          }
        }
        const copyUpdate = await tx.copy.updateMany({
          where: { id: loan.copyId, status: "LOANED" },
          data: {
            status: "AVAILABLE",
            ...(parsed.data.conservationCondition
              ? { conservationCondition: parsed.data.conservationCondition }
              : {}),
          },
        });
        if (copyUpdate.count !== 1) throw new Error("LOAN_COPY_STATUS_INVALID");
        await tx.loanNotification.updateMany({
          where: { loanId: loan.id, status: "PENDING" },
          data: {
            status: "UNDELIVERED",
            failureReason: "Empréstimo devolvido; aviso cancelado.",
          },
        });
        notificationEntryId = await this.waitlistService.promoteReturnedCopy(
          tx,
          loan.copy.bookId,
          loan.copyId,
          loan.id,
          librarianId,
        );
        return {
          loanId: loan.id,
          status: "RETURNED",
          returnedAt,
          overdueDays,
          penaltyDays,
          copyStatus: notificationEntryId ? "RESERVED" : "AVAILABLE",
        };
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
    if (notificationEntryId)
      await this.waitlistService.notifyReservedEntry(notificationEntryId);
    return result;
  }

  async createLoan(input: unknown, librarianId: string) {
    const parsed = CreateLoanSchema.safeParse(input);

    if (!parsed.success) {
      const issue = parsed.error.issues[0];

      if (issue?.path[0] === "readerId") {
        throw new Error("LOAN_READER_ID_INVALID");
      }

      if (issue?.path[0] === "readerType") {
        throw new Error("LOAN_READER_TYPE_INVALID");
      }

      if (issue?.path[0] === "inventoryCode") {
        throw new Error(
          issue.message === "LOAN_INVENTORY_CODE_REQUIRED"
            ? "LOAN_INVENTORY_CODE_REQUIRED"
            : "LOAN_INVENTORY_CODE_INVALID",
        );
      }

      throw new Error("LOAN_INPUT_INVALID");
    }

    const { readerId, readerType, inventoryCode } = parsed.data;
    const loanDate = startOfToday();

    try {
      return await prisma.$transaction(
        async (tx) => {
          const reader =
            readerType === "STUDENT"
              ? await tx.student.findUnique({
                  where: { id: readerId },
                  select: {
                    id: true,
                    isActive: true,
                    person: {
                      select: { name: true },
                    },
                  },
                })
              : await tx.professor.findUnique({
                  where: { id: readerId },
                  select: {
                    id: true,
                    isActive: true,
                    person: {
                      select: { name: true },
                    },
                  },
                });

          if (!reader) {
            throw new Error("LOAN_READER_NOT_FOUND");
          }

          if (!reader.isActive) {
            throw new Error("LOAN_READER_BLOCKED");
          }

          const activeBlock = await tx.readerBlock.findFirst({
            where: {
              ...(readerType === "STUDENT"
                ? { studentId: readerId }
                : { professorId: readerId }),
              unblockedAt: null,
            },
            select: { id: true },
          });
          if (activeBlock) throw new Error("LOAN_READER_BLOCKED");

          const rule = await tx.loanRule.findUnique({
            where: { profile: readerType },
            select: {
              loanPeriodDays: true,
              maxSimultaneousLoans: true,
              blockingDaysPerOverdueDay: true,
            },
          });

          if (!rule) {
            throw new Error("LOAN_RULE_NOT_FOUND");
          }

          const readerLoanFilter =
            readerType === "STUDENT"
              ? { studentId: readerId }
              : { professorId: readerId };

          const ongoingLoans = await tx.loan.findMany({
            where: {
              ...readerLoanFilter,
              status: "IN_PROGRESS",
            },
            select: {
              dueDate: true,
            },
          });

          const overdueLoans = ongoingLoans.filter(
            (loan) => loan.dueDate < loanDate,
          );

          if (overdueLoans.length > 0) {
            throw new Error("LOAN_READER_HAS_OVERDUE");
          }

          if (ongoingLoans.length >= rule.maxSimultaneousLoans) {
            throw new Error("LOAN_LIMIT_REACHED");
          }

          const copy = await tx.copy.findUnique({
            where: { inventoryCode },
            select: {
              id: true,
              inventoryCode: true,
              status: true,
              bookId: true,
              book: {
                select: {
                  title: true,
                  isActive: true,
                },
              },
            },
          });

          if (!copy) {
            throw new Error("LOAN_COPY_NOT_FOUND");
          }

          const reservation =
            copy.status === "RESERVED"
              ? await tx.bookWaitlistEntry.findFirst({
                  where: {
                    bookId: copy.bookId,
                    reservedCopyId: copy.id,
                    status: "RESERVED",
                    ...(readerType === "STUDENT"
                      ? { studentId: readerId }
                      : { professorId: readerId }),
                  },
                  select: { id: true },
                })
              : null;
          if (copy.status !== "AVAILABLE" && !reservation) {
            throw new Error("LOAN_COPY_UNAVAILABLE");
          }

          if (!copy.book.isActive) {
            throw new Error("LOAN_BOOK_INACTIVE");
          }

          const dueDate = addDays(loanDate, rule.loanPeriodDays);

          const loan = await tx.loan.create({
            data: {
              ...(readerType === "STUDENT"
                ? { studentId: readerId }
                : { professorId: readerId }),
              copyId: copy.id,
              librarianId,
              loanDate,
              dueDate,
              status: "IN_PROGRESS",
              renewalCount: 0,
              loanPeriodDaysAtLoan: rule.loanPeriodDays,
              blockingDaysPerOverdueDayAtLoan: rule.blockingDaysPerOverdueDay,
            },
            select: {
              id: true,
              status: true,
              loanDate: true,
              dueDate: true,
              renewalCount: true,
              copy: {
                select: {
                  inventoryCode: true,
                  book: {
                    select: {
                      title: true,
                    },
                  },
                },
              },
            },
          });

          const updatedCopy = await tx.copy.updateMany({
            where: {
              id: copy.id,
              status: copy.status,
            },
            data: {
              status: "LOANED",
            },
          });

          if (updatedCopy.count !== 1) {
            throw new Error("LOAN_COPY_UNAVAILABLE");
          }

          if (reservation) {
            await tx.bookWaitlistEntry.update({
              where: { id: reservation.id },
              data: { status: "ATTENDED" },
            });
            await tx.bookWaitlistEvent.create({
              data: {
                bookId: copy.bookId,
                entryId: reservation.id,
                librarianId,
                copyId: copy.id,
                loanId: loan.id,
                type: "ATTENDANCE",
              },
            });
            const activeQueue = await tx.bookWaitlistEntry.findMany({
              where: {
                bookId: copy.bookId,
                status: { in: ["WAITING", "RESERVED"] },
              },
              orderBy: [{ position: "asc" }, { createdAt: "asc" }],
              select: { id: true },
            });
            for (const [index, item] of activeQueue.entries()) {
              await tx.bookWaitlistEntry.update({
                where: { id: item.id },
                data: { position: index + 1 },
              });
            }
          }

          return {
            ...loan,
            reader: {
              id: reader.id,
              name: reader.person.name,
              type: readerType,
            },
          };
        },
        {
          isolationLevel: Prisma.TransactionIsolationLevel.Serializable,
        },
      );
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "LOAN_READER_HAS_OVERDUE"
      ) {
        const readerFilter =
          readerType === "STUDENT"
            ? { studentId: readerId }
            : { professorId: readerId };
        const current = await prisma.readerBlock.findFirst({
          where: { ...readerFilter, unblockedAt: null },
          select: { id: true },
        });
        if (!current) {
          try {
            await prisma.readerBlock.create({
              data: {
                ...readerFilter,
                source: "OVERDUE",
                blockedAt: new Date(),
                reason: "Empréstimo(s) em atraso",
              },
            });
          } catch (blockError) {
            if (!isDatabaseError(blockError) || blockError.code !== "P2002") {
              throw blockError;
            }
          }
        }
      }
      if (error instanceof Error && error.message.startsWith("LOAN_")) {
        throw error;
      }

      if (isDatabaseError(error) && ["P2002", "P2034"].includes(error.code)) {
        throw new Error("LOAN_COPY_UNAVAILABLE");
      }

      throw error;
    }
  }

  async searchOngoingLoans(input: unknown) {
    const parsed = SearchOngoingLoansSchema.safeParse(input);

    if (!parsed.success) {
      throw new Error("LOAN_SEARCH_INPUT_INVALID");
    }

    const filters = parsed.data;
    const andFilters: object[] = [];

    if (filters.name) {
      andFilters.push({
        OR: [
          { student: { person: { name: { contains: filters.name } } } },
          { professor: { person: { name: { contains: filters.name } } } },
        ],
      });
    }

    if (filters.registrationNumber) {
      andFilters.push({
        OR: [
          {
            student: {
              registrationNumber: { contains: filters.registrationNumber },
            },
          },
          {
            professor: {
              registrationNumber: { contains: filters.registrationNumber },
            },
          },
        ],
      });
    }

    return prisma.loan.findMany({
      where: {
        status: "IN_PROGRESS",
        ...(andFilters.length > 0 ? { AND: andFilters } : {}),
        ...((filters.inventoryCode || filters.title) && {
          copy: {
            ...(filters.inventoryCode && {
              inventoryCode: { contains: filters.inventoryCode },
            }),
            ...(filters.title && {
              book: { title: { contains: filters.title } },
            }),
          },
        }),
      },
      orderBy: [{ dueDate: "asc" }, { loanDate: "desc" }],
      select: {
        id: true,
        loanDate: true,
        dueDate: true,
        status: true,
        renewalCount: true,
        student: {
          select: {
            registrationNumber: true,
            person: { select: { name: true } },
          },
        },
        professor: {
          select: {
            registrationNumber: true,
            person: { select: { name: true } },
          },
        },
        copy: {
          select: {
            inventoryCode: true,
            book: { select: { title: true } },
          },
        },
      },
    });
  }

  async searchOverdueLoans(input: unknown) {
    const parsed = SearchOverdueLoansSchema.safeParse(input ?? {});
    if (!parsed.success) throw new Error("LOAN_OVERDUE_SEARCH_INPUT_INVALID");

    const filters = parsed.data;
    const today = startOfToday();
    const loans = await prisma.loan.findMany({
      where: { status: "IN_PROGRESS", dueDate: { lt: today } },
      select: {
        id: true,
        loanDate: true,
        dueDate: true,
        blockingDaysPerOverdueDayAtLoan: true,
        studentId: true,
        professorId: true,
        student: {
          select: {
            id: true,
            isActive: true,
            registrationNumber: true,
            person: { select: { name: true } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: { id: true },
              take: 1,
            },
          },
        },
        professor: {
          select: {
            id: true,
            isActive: true,
            registrationNumber: true,
            person: { select: { name: true } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: { id: true },
              take: 1,
            },
          },
        },
        copy: {
          select: { inventoryCode: true, book: { select: { title: true } } },
        },
        notifications: {
          where: { type: "OVERDUE" },
          orderBy: [{ createdAt: "desc" }],
          select: {
            dueDate: true,
            status: true,
            sentAt: true,
            lastAttemptAt: true,
          },
        },
      },
    });

    const dayMs = 86_400_000;
    const current = loans
      .map((loan) => {
        const reader = loan.student ?? loan.professor;
        if (!reader) return null;
        const type = loan.studentId
          ? ("STUDENT" as const)
          : ("PROFESSOR" as const);
        const overdueDays = Math.floor(
          (localDay(today).getTime() - localDay(loan.dueDate).getTime()) /
            dayMs,
        );
        const status =
          reader.isActive && reader.readerBlocks.length === 0
            ? ("ACTIVE" as const)
            : ("BLOCKED" as const);
        const text = filters.text?.toLocaleLowerCase();
        if (filters.readerType && type !== filters.readerType) return null;
        if (filters.readerStatus && status !== filters.readerStatus)
          return null;
        if (filters.minOverdueDays && overdueDays < filters.minOverdueDays)
          return null;
        if (
          text &&
          ![
            reader.person.name,
            loan.copy.book.title,
            loan.copy.inventoryCode,
          ].some((value) => value.toLocaleLowerCase().includes(text))
        )
          return null;
        const notice = loan.notifications.find(
          (item) => item.dueDate.getTime() === loan.dueDate.getTime(),
        );
        return {
          id: loan.id,
          inventoryCode: loan.copy.inventoryCode,
          bookTitle: loan.copy.book.title,
          reader: { id: reader.id, name: reader.person.name, type, status },
          loanDate: loan.loanDate,
          dueDate: loan.dueDate,
          overdueDays,
          estimatedPenaltyDays:
            overdueDays * loan.blockingDaysPerOverdueDayAtLoan,
          notification: notice
            ? {
                status: notice.status,
                lastNotifiedAt: notice.sentAt ?? notice.lastAttemptAt,
              }
            : null,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    const sortBy = filters.sortBy ?? "OVERDUE_DAYS";
    const direction =
      filters.sortDirection ?? (sortBy === "OVERDUE_DAYS" ? "desc" : "asc");
    const multiplier = direction === "asc" ? 1 : -1;
    current.sort((a, b) => {
      if (sortBy === "OVERDUE_DAYS")
        return (
          b.overdueDays - a.overdueDays ||
          a.reader.name.localeCompare(b.reader.name, "pt-BR")
        );
      const comparison =
        sortBy === "TITLE"
          ? a.bookTitle.localeCompare(b.bookTitle, "pt-BR")
          : sortBy === "READER"
            ? a.reader.name.localeCompare(b.reader.name, "pt-BR")
            : a.estimatedPenaltyDays - b.estimatedPenaltyDays;
      return (
        comparison * multiplier ||
        b.overdueDays - a.overdueDays ||
        a.reader.name.localeCompare(b.reader.name, "pt-BR")
      );
    });
    return current;
  }

  async updateDueDate(input: unknown, librarianId: string) {
    const parsed = UpdateLoanDueDateSchema.safeParse(input);

    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(issue?.message ?? "LOAN_DUE_DATE_INPUT_INVALID");
    }

    const { loanId, newDueDate: newDueDateValue, reason } = parsed.data;
    const newDueDate = parseLocalDate(newDueDateValue);
    const today = startOfToday();

    if (newDueDate < today) {
      throw new Error("LOAN_DUE_DATE_BEFORE_TODAY");
    }

    if (newDueDate > addCalendarMonths(today, 3)) {
      throw new Error("LOAN_DUE_DATE_LIMIT_EXCEEDED");
    }

    return prisma.$transaction(async (tx) => {
      const loan = await tx.loan.findUnique({
        where: { id: loanId },
        select: {
          id: true,
          loanDate: true,
          dueDate: true,
          status: true,
        },
      });

      if (!loan) {
        throw new Error("LOAN_NOT_FOUND");
      }

      if (loan.status !== "IN_PROGRESS") {
        throw new Error("LOAN_NOT_IN_PROGRESS");
      }

      if (newDueDate < localDay(loan.loanDate)) {
        throw new Error("LOAN_DUE_DATE_BEFORE_LOAN_DATE");
      }

      const updateResult = await tx.loan.updateMany({
        where: {
          id: loan.id,
          status: "IN_PROGRESS",
        },
        data: {
          dueDate: newDueDate,
        },
      });

      if (updateResult.count !== 1) {
        throw new Error("LOAN_NOT_IN_PROGRESS");
      }

      await tx.loanNotification.updateMany({
        where: {
          loanId: loan.id,
          dueDate: loan.dueDate,
          status: "PENDING",
        },
        data: {
          status: "UNDELIVERED",
          failureReason:
            "A data de devolução foi alterada; aviso anterior substituído.",
        },
      });

      await tx.loanDueDateChange.create({
        data: {
          loanId: loan.id,
          librarianId,
          previousDueDate: loan.dueDate,
          newDueDate,
          reason,
        },
      });

      return {
        loanId: loan.id,
        previousDueDate: loan.dueDate,
        newDueDate,
        reason,
      };
    });
  }
}
