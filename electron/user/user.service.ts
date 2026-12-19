import { prisma } from "../database";
import { UserDetailsSchema } from "../user/user.details.schemas";
import { SearchUsersSchema } from "../user/user.search.schemas";

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export class UserService {
  async getUserDetails(input: unknown) {
    const parsed = UserDetailsSchema.safeParse(input);
    if (!parsed.success) {
      throw new Error(
        parsed.error.issues[0]?.message ?? "USER_DETAILS_INPUT_INVALID",
      );
    }

    const { readerId, readerType } = parsed.data;
    const reader =
      readerType === "STUDENT"
        ? await prisma.student.findUnique({
            where: { id: readerId },
            select: {
              id: true,
              registrationNumber: true,
              course: true,
              isActive: true,
              readerBlocks: { orderBy: { blockedAt: "asc" }, select: { id: true, source: true, reason: true, blockedAt: true, unblockedAt: true, endedBy: { select: { person: { select: { name: true } } } } } },
              person: { select: { name: true, cpf: true, email: true } },
              loans: {
                where: { status: "IN_PROGRESS" },
                orderBy: [{ dueDate: "asc" }, { loanDate: "desc" }],
                select: {
                  id: true,
                  loanDate: true,
                  dueDate: true,
                  renewalCount: true,
                  copy: {
                    select: {
                      inventoryCode: true,
                      book: { select: { title: true } },
                    },
                  },
                },
              },

            },
          })
        : await prisma.professor.findUnique({
            where: { id: readerId },
            select: {
              id: true,
              registrationNumber: true,
              department: true,
              isActive: true,
              readerBlocks: { orderBy: { blockedAt: "asc" }, select: { id: true, source: true, reason: true, blockedAt: true, unblockedAt: true, endedBy: { select: { person: { select: { name: true } } } } } },
              person: { select: { name: true, cpf: true, email: true } },
              loans: {
                where: { status: "IN_PROGRESS" },
                orderBy: [{ dueDate: "asc" }, { loanDate: "desc" }],
                select: {
                  id: true,
                  loanDate: true,
                  dueDate: true,
                  renewalCount: true,
                  copy: {
                    select: {
                      inventoryCode: true,
                      book: { select: { title: true } },
                    },
                  },
                },
              },

            },
          });

    if (!reader) throw new Error("USER_DETAILS_NOT_FOUND");
    const rule = await prisma.loanRule.findUnique({
      where: { profile: readerType },
      select: { maxSimultaneousLoans: true },
    });
    if (!rule) throw new Error("USER_DETAILS_RULE_NOT_FOUND");

    const readerFilter =
      readerType === "STUDENT"
        ? { studentId: readerId }
        : { professorId: readerId };
    const blockHistory = await Promise.all(
      reader.readerBlocks.map(async (block) => {
        const sourceLoans = block.source === "OVERDUE"
          ? await prisma.loan.findMany({
              where: {
                ...readerFilter,
                loanDate: { lte: block.blockedAt },
                dueDate: { lt: block.blockedAt },
                OR: [{ returnedAt: null }, { returnedAt: { gte: block.blockedAt } }],
              },
              select: { id: true, dueDate: true, copy: { select: { inventoryCode: true, book: { select: { title: true } } } } },
              orderBy: { dueDate: "asc" },
            })
          : [];
        return {
          blockedAt: block.blockedAt,
          unlockedAt: block.unblockedAt,
          unlockedBy: block.endedBy?.person.name ?? null,
          reason: block.reason,
          source: block.source,
          sourceLoans,
        };
      }),
    );
    const activeBlock = reader.readerBlocks.find((block) => block.unblockedAt === null) ?? null;
    const overdueLoans = activeBlock?.source === "OVERDUE"
      ? blockHistory.find((block) => block.blockedAt.getTime() === activeBlock.blockedAt.getTime())?.sourceLoans ?? []
      : [];
    const today = startOfToday();
    const loans = reader.loans.map((loan) => ({
      ...loan,
      situation:
        loan.dueDate < today ? ("OVERDUE" as const) : ("ON_TIME" as const),
    }));

    return {
      id: reader.id,
      type: readerType,
      name: reader.person.name,
      cpf: reader.person.cpf,
      email: reader.person.email,
      registrationNumber: reader.registrationNumber,
      additionalInfo: "course" in reader ? reader.course : reader.department,
      status: activeBlock ? ("BLOCKED" as const) : ("ACTIVE" as const),
      blockedAt: activeBlock?.blockedAt ?? null,
      blockReason: activeBlock?.reason ?? null,
      blockSource: activeBlock?.source ?? null,
      overdueLoans,
      loans,
      ongoingLoanCount: loans.length,
      maxSimultaneousLoans: rule.maxSimultaneousLoans,
      blockHistory,
    };
  }

  async searchUsers(input: unknown) {
    const parsed = SearchUsersSchema.safeParse(input);

    if (!parsed.success) {
      const issue = parsed.error.issues[0];

      if (issue?.message === "USER_SEARCH_CRITERIA_REQUIRED") {
        throw new Error("USER_SEARCH_CRITERIA_REQUIRED");
      }
      if (issue?.message === "USER_SEARCH_NAME_TOO_SHORT") {
        throw new Error("USER_SEARCH_NAME_TOO_SHORT");
      }
      if (issue?.path[0] === "cpf") {
        throw new Error("USER_SEARCH_CPF_INVALID");
      }
      if (issue?.path[0] === "registrationNumber") {
        throw new Error("USER_SEARCH_REGISTRATION_INVALID");
      }
      if (issue?.path[0] === "type" || issue?.path[0] === "status") {
        throw new Error("USER_SEARCH_FILTER_INVALID");
      }

      throw new Error("USER_SEARCH_FILTERS_INVALID");
    }

    const filters = parsed.data;

    const types = filters.type
      ? [filters.type]
      : (["STUDENT", "PROFESSOR"] as const);

    const results = await Promise.all(
      types.map(async (type) => {
        if (type === "STUDENT") {
          const students = await prisma.student.findMany({
            where: {
              ...(filters.registrationNumber
                ? { registrationNumber: filters.registrationNumber }
                : {}),
              ...(filters.status === "BLOCKED" ? { readerBlocks: { some: { unblockedAt: null } } } : filters.status === "ACTIVE" ? { readerBlocks: { none: { unblockedAt: null } } } : {}),
              person: {
                ...(filters.name ? { name: { contains: filters.name } } : {}),
                ...(filters.cpf ? { cpf: filters.cpf } : {}),
              },
            },
            select: {
              id: true,
              registrationNumber: true,
              person: { select: { name: true } },
              readerBlocks: { where: { unblockedAt: null }, select: { blockedAt: true, reason: true } },
            },
          });

          return students.map((student) => ({
              id: student.id,
              name: student.person.name,
              type: "STUDENT" as const,
              registrationNumber: student.registrationNumber,
              status: student.readerBlocks.length ? ("BLOCKED" as const) : ("ACTIVE" as const),
              blockedAt: student.readerBlocks[0]?.blockedAt ?? null,
              blockReason: student.readerBlocks[0]?.reason ?? null,
            }));
        }

        const professors = await prisma.professor.findMany({
          where: {
            ...(filters.registrationNumber
              ? { registrationNumber: filters.registrationNumber }
              : {}),
            ...(filters.status === "BLOCKED" ? { readerBlocks: { some: { unblockedAt: null } } } : filters.status === "ACTIVE" ? { readerBlocks: { none: { unblockedAt: null } } } : {}),
            person: {
              ...(filters.name ? { name: { contains: filters.name } } : {}),
              ...(filters.cpf ? { cpf: filters.cpf } : {}),
            },
          },
          select: {
            id: true,
            registrationNumber: true,
            person: { select: { name: true } },
            readerBlocks: { where: { unblockedAt: null }, select: { blockedAt: true, reason: true } },
          },
        });

        return professors.map((professor) => ({
            id: professor.id,
            name: professor.person.name,
            type: "PROFESSOR" as const,
            registrationNumber: professor.registrationNumber,
            status: professor.readerBlocks.length ? ("BLOCKED" as const) : ("ACTIVE" as const),
            blockedAt: professor.readerBlocks[0]?.blockedAt ?? null,
            blockReason: professor.readerBlocks[0]?.reason ?? null,
          }));
      }),
    );

    return results.flat().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }
}
