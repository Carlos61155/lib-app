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
    if (!parsed.success)
      throw new Error(
        parsed.error.issues[0]?.message ?? "UNLOCK_SEARCH_FILTERS_INVALID",
      );
    const filters = parsed.data;
    const types = filters.type
      ? [filters.type]
      : (["STUDENT", "PROFESSOR"] as const);
    const found = await Promise.all(
      types.map(async (type) => {
        const person = {
          ...(filters.name ? { name: { contains: filters.name } } : {}),
          ...(filters.cpf ? { cpf: filters.cpf } : {}),
        };
        const where = {
          readerBlocks: { some: { unblockedAt: null } },
          ...(filters.registrationNumber
            ? { registrationNumber: filters.registrationNumber }
            : {}),
          person,
        };
        if (type === "STUDENT") {
          const readers = await prisma.student.findMany({
            where,
            select: {
              id: true,
              registrationNumber: true,
              person: { select: { name: true } },
              readerBlocks: {
                where: { unblockedAt: null },
                select: {
                  id: true,
                  source: true,
                  reason: true,
                  blockedAt: true,
                },
              },
            },
          });
          return readers.map((r) => ({
            id: r.id,
            blockId: r.readerBlocks[0].id,
            name: r.person.name,
            type: "STUDENT" as const,
            registrationNumber: r.registrationNumber,
            source: r.readerBlocks[0].source,
            reason: r.readerBlocks[0].reason,
            blockedAt: r.readerBlocks[0].blockedAt,
          }));
        }
        const readers = await prisma.professor.findMany({
          where,
          select: {
            id: true,
            registrationNumber: true,
            person: { select: { name: true } },
            readerBlocks: {
              where: { unblockedAt: null },
              select: { id: true, source: true, reason: true, blockedAt: true },
            },
          },
        });
        return readers.map((r) => ({
          id: r.id,
          blockId: r.readerBlocks[0].id,
          name: r.person.name,
          type: "PROFESSOR" as const,
          registrationNumber: r.registrationNumber,
          source: r.readerBlocks[0].source,
          reason: r.readerBlocks[0].reason,
          blockedAt: r.readerBlocks[0].blockedAt,
        }));
      }),
    );
    return found.flat().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  async unlockReader(input: unknown, librarianId: string) {
    const parsed = UnlockReaderSchema.safeParse(input);
    if (!parsed.success)
      throw new Error(
        parsed.error.issues[0]?.message ?? "UNLOCK_INPUT_INVALID",
      );
    const { readerId, readerType } = parsed.data;
    const today = startOfToday();
    return prisma.$transaction(
      async (tx) => {
        const reader =
          readerType === "STUDENT"
            ? await tx.student.findUnique({
                where: { id: readerId },
                select: { id: true, person: { select: { name: true } } },
              })
            : await tx.professor.findUnique({
                where: { id: readerId },
                select: { id: true, person: { select: { name: true } } },
              });
        if (!reader) throw new Error("UNLOCK_READER_NOT_FOUND");
        const block = await tx.readerBlock.findFirst({
          where: {
            ...(readerType === "STUDENT"
              ? { studentId: readerId }
              : { professorId: readerId }),
            unblockedAt: null,
          },
          orderBy: { blockedAt: "desc" },
        });
        if (!block) throw new Error("UNLOCK_READER_NOT_BLOCKED");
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
        const updated = await tx.readerBlock.updateMany({
          where: { id: block.id, unblockedAt: null },
          data: { unblockedAt: new Date(), endedByLibrarianId: librarianId },
        });
        if (updated.count !== 1) throw new Error("UNLOCK_READER_STATE_CHANGED");
        return {
          id: block.id,
          blockedAt: block.blockedAt,
          unlockedAt: new Date(),
          reason: block.reason,
          source: block.source,
          reader: { id: reader.id, name: reader.person.name, type: readerType },
        };
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
  }
}
