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
              blockedAt: true,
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
              unlockLogs: {
                orderBy: { blockedAt: "asc" },
                select: {
                  blockedAt: true,
                  unlockedAt: true,
                  librarian: { select: { person: { select: { name: true } } } },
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
              blockedAt: true,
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
              unlockLogs: {
                orderBy: { blockedAt: "asc" },
                select: {
                  blockedAt: true,
                  unlockedAt: true,
                  librarian: { select: { person: { select: { name: true } } } },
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
      reader.unlockLogs.map(async (log) => {
        const sourceLoans = await prisma.loan.findMany({
          where: {
            ...readerFilter,
            loanDate: { lte: log.blockedAt },
            dueDate: { lt: log.blockedAt },
            OR: [{ returnedAt: null }, { returnedAt: { gte: log.blockedAt } }],
          },
          select: {
            id: true,
            dueDate: true,
            copy: {
              select: {
                inventoryCode: true,
                book: { select: { title: true } },
              },
            },
          },
          orderBy: { dueDate: "asc" },
        });
        return {
          blockedAt: log.blockedAt,
          unlockedAt: log.unlockedAt,
          unlockedBy: log.librarian.person.name,
          reason: sourceLoans.length
            ? "Empréstimo(s) em atraso"
            : "Não registrado",
          sourceLoans,
        };
      }),
    );

    const overdueLoans = reader.blockedAt
      ? await prisma.loan.findMany({
          where: {
            ...readerFilter,
            loanDate: { lte: reader.blockedAt },
            dueDate: { lt: reader.blockedAt },
            OR: [
              { returnedAt: null },
              { returnedAt: { gte: reader.blockedAt } },
            ],
          },
          select: {
            id: true,
            dueDate: true,
            copy: {
              select: {
                inventoryCode: true,
                book: { select: { title: true } },
              },
            },
          },
          orderBy: { dueDate: "asc" },
        })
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
      status: reader.isActive ? ("ACTIVE" as const) : ("BLOCKED" as const),
      blockedAt: reader.blockedAt,
      blockReason: reader.isActive ? null : "Empréstimo(s) em atraso",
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
        const isActive =
          filters.status === "ACTIVE"
            ? true
            : filters.status === "BLOCKED"
              ? false
              : undefined;

        if (type === "STUDENT") {
          const students = await prisma.student.findMany({
            where: {
              ...(filters.registrationNumber
                ? { registrationNumber: filters.registrationNumber }
                : {}),
              ...(isActive !== undefined ? { isActive } : {}),
              person: {
                ...(filters.name ? { name: { contains: filters.name } } : {}),
                ...(filters.cpf ? { cpf: filters.cpf } : {}),
              },
            },
            select: {
              id: true,
              registrationNumber: true,
              isActive: true,
              blockedAt: true,
              person: { select: { name: true } },
            },
          });

          return students.map((student) => ({
            id: student.id,
            name: student.person.name,
            type: "STUDENT" as const,
            registrationNumber: student.registrationNumber,
            status: student.isActive
              ? ("ACTIVE" as const)
              : ("BLOCKED" as const),
            blockedAt: student.blockedAt,
          }));
        }

        const professors = await prisma.professor.findMany({
          where: {
            ...(filters.registrationNumber
              ? { registrationNumber: filters.registrationNumber }
              : {}),
            ...(isActive !== undefined ? { isActive } : {}),
            person: {
              ...(filters.name ? { name: { contains: filters.name } } : {}),
              ...(filters.cpf ? { cpf: filters.cpf } : {}),
            },
          },
          select: {
            id: true,
            registrationNumber: true,
            isActive: true,
            blockedAt: true,
            person: { select: { name: true } },
          },
        });

        return professors.map((professor) => ({
          id: professor.id,
          name: professor.person.name,
          type: "PROFESSOR" as const,
          registrationNumber: professor.registrationNumber,
          status: professor.isActive
            ? ("ACTIVE" as const)
            : ("BLOCKED" as const),
          blockedAt: professor.blockedAt,
        }));
      }),
    );

    return results.flat().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }
}
