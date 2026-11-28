import { Prisma } from "../generated/prisma/client";
import { prisma } from "../database";
import {
  SearchBlockedReadersSchema,
  UnlockReaderSchema,
} from "./unlock.schemas";

function startOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export class ReaderUnlockService {
  async searchBlockedReaders(input: unknown) {
    const parsed = SearchBlockedReadersSchema.safeParse(input);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(issue?.message ?? "UNLOCK_SEARCH_FILTERS_INVALID");
    }

    const filters = parsed.data;
    const types = filters.type
      ? [filters.type]
      : (["STUDENT", "PROFESSOR"] as const);
    const found = await Promise.all(
      types.map(async (type) => {
        const where = {
          isActive: false,
          blockedAt: { not: null },
          ...(filters.registrationNumber
            ? { registrationNumber: filters.registrationNumber }
            : {}),
          person: {
            ...(filters.name ? { name: { contains: filters.name } } : {}),
            ...(filters.cpf ? { cpf: filters.cpf } : {}),
          },
        };
        if (type === "STUDENT") {
          const readers = await prisma.student.findMany({
            where,
            select: {
              id: true,
              registrationNumber: true,
              blockedAt: true,
              person: { select: { name: true } },
            },
          });
          return readers.map((r) => ({
            id: r.id,
            name: r.person.name,
            type: "STUDENT" as const,
            registrationNumber: r.registrationNumber,
            blockedAt: r.blockedAt,
          }));
        }
        const readers = await prisma.professor.findMany({
          where,
          select: {
            id: true,
            registrationNumber: true,
            blockedAt: true,
            person: { select: { name: true } },
          },
        });
        return readers.map((r) => ({
          id: r.id,
          name: r.person.name,
          type: "PROFESSOR" as const,
          registrationNumber: r.registrationNumber,
          blockedAt: r.blockedAt,
        }));
      }),
    );
    return found.flat().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  async unlockReader(input: unknown, librarianId: string) {
    const parsed = UnlockReaderSchema.safeParse(input);
    if (!parsed.success) {
      const issue = parsed.error.issues[0];
      throw new Error(issue?.message ?? "UNLOCK_INPUT_INVALID");
    }
    const { readerId, readerType } = parsed.data;
    const today = startOfToday();

    return prisma.$transaction(
      async (tx) => {
        const reader =
          readerType === "STUDENT"
            ? await tx.student.findUnique({
                where: { id: readerId },
                select: {
                  id: true,
                  isActive: true,
                  blockedAt: true,
                  person: { select: { name: true } },
                },
              })
            : await tx.professor.findUnique({
                where: { id: readerId },
                select: {
                  id: true,
                  isActive: true,
                  blockedAt: true,
                  person: { select: { name: true } },
                },
              });
        if (!reader) throw new Error("UNLOCK_READER_NOT_FOUND");
        if (reader.isActive || !reader.blockedAt)
          throw new Error("UNLOCK_READER_NOT_BLOCKED");

        const overdue = await tx.loan.findFirst({
          where: {
            ...(readerType === "STUDENT"
              ? { studentId: readerId }
              : { professorId: readerId }),
            status: "IN_PROGRESS",
            dueDate: { lt: today },
          },
          select: { id: true },
        });
        if (overdue) throw new Error("UNLOCK_READER_HAS_OVERDUE");

        const updated =
          readerType === "STUDENT"
            ? await tx.student.updateMany({
                where: {
                  id: readerId,
                  isActive: false,
                  blockedAt: reader.blockedAt,
                },
                data: { isActive: true, blockedAt: null },
              })
            : await tx.professor.updateMany({
                where: {
                  id: readerId,
                  isActive: false,
                  blockedAt: reader.blockedAt,
                },
                data: { isActive: true, blockedAt: null },
              });
        if (updated.count !== 1) throw new Error("UNLOCK_READER_STATE_CHANGED");

        const log = await tx.readerUnlockLog.create({
          data: {
            ...(readerType === "STUDENT"
              ? { studentId: readerId }
              : { professorId: readerId }),
            librarianId,
            blockedAt: reader.blockedAt,
          },
          select: { id: true, blockedAt: true, unlockedAt: true },
        });
        return {
          ...log,
          reader: { id: reader.id, name: reader.person.name, type: readerType },
        };
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
  }
}
