import { Prisma } from "../generated/prisma/client";
import { prisma } from "../database";
import {
  BlockReaderSchema,
  SearchReadersForBlockSchema,
} from "./reader-block.schemas";

export class ReaderBlockService {
  async searchReaders(input: unknown) {
    const parsed = SearchReadersForBlockSchema.safeParse(input);
    if (!parsed.success)
      throw new Error(
        parsed.error.issues[0]?.message ?? "READER_BLOCK_SEARCH_INVALID",
      );
    const filters = parsed.data;
    const types = filters.type
      ? [filters.type]
      : (["STUDENT", "PROFESSOR"] as const);
    const found = await Promise.all(
      types.map(async (type) => {
        const where = {
          isActive: true,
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
              person: { select: { name: true } },
              readerBlocks: {
                where: { unblockedAt: null },
                select: {
                  id: true,
                  blockedAt: true,
                  reason: true,
                  source: true,
                },
              },
            },
          });
          return readers
            .filter(
              (r) =>
                filters.status === undefined ||
                (filters.status === "BLOCKED") === r.readerBlocks.length > 0,
            )
            .map((r) => ({
              id: r.id,
              name: r.person.name,
              type: "STUDENT" as const,
              registrationNumber: r.registrationNumber,
              status: r.readerBlocks.length
                ? ("BLOCKED" as const)
                : ("ACTIVE" as const),
              blockedAt: r.readerBlocks[0]?.blockedAt ?? null,
              blockReason: r.readerBlocks[0]?.reason ?? null,
              blockSource: r.readerBlocks[0]?.source ?? null,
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
              select: { id: true, blockedAt: true, reason: true, source: true },
            },
          },
        });
        return readers
          .filter(
            (r) =>
              filters.status === undefined ||
              (filters.status === "BLOCKED") === r.readerBlocks.length > 0,
          )
          .map((r) => ({
            id: r.id,
            name: r.person.name,
            type: "PROFESSOR" as const,
            registrationNumber: r.registrationNumber,
            status: r.readerBlocks.length
              ? ("BLOCKED" as const)
              : ("ACTIVE" as const),
            blockedAt: r.readerBlocks[0]?.blockedAt ?? null,
            blockReason: r.readerBlocks[0]?.reason ?? null,
            blockSource: r.readerBlocks[0]?.source ?? null,
          }));
      }),
    );
    return found.flat().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }

  async blockReader(input: unknown, librarianId: string) {
    const parsed = BlockReaderSchema.safeParse(input);
    if (!parsed.success)
      throw new Error(
        parsed.error.issues[0]?.message ?? "READER_BLOCK_INPUT_INVALID",
      );
    const { readerId, readerType, reason } = parsed.data;
    try {
      return await prisma.$transaction(
        async (tx) => {
          const reader =
            readerType === "STUDENT"
              ? await tx.student.findUnique({
                  where: { id: readerId },
                  select: {
                    id: true,
                    registrationNumber: true,
                    isActive: true,
                    person: { select: { name: true } },
                  },
                })
              : await tx.professor.findUnique({
                  where: { id: readerId },
                  select: {
                    id: true,
                    registrationNumber: true,
                    isActive: true,
                    person: { select: { name: true } },
                  },
                });
          if (!reader) throw new Error("READER_BLOCK_NOT_FOUND");
          if (!reader.isActive) throw new Error("READER_BLOCK_NOT_ELIGIBLE");
          const readerFilter =
            readerType === "STUDENT"
              ? { studentId: readerId }
              : { professorId: readerId };
          const current = await tx.readerBlock.findFirst({
            where: { ...readerFilter, unblockedAt: null },
            select: { id: true },
          });
          if (current) throw new Error("READER_ALREADY_BLOCKED");
          const block = await tx.readerBlock.create({
            data: {
              ...readerFilter,
              source: "MANUAL",
              createdByLibrarianId: librarianId,
              blockedAt: new Date(),
              reason,
            },
            select: { id: true, source: true, reason: true, blockedAt: true },
          });
          return {
            ...block,
            reader: {
              id: reader.id,
              name: reader.person.name,
              type: readerType,
              registrationNumber: reader.registrationNumber,
              status: "BLOCKED" as const,
            },
          };
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
    } catch (error) {
      if (error instanceof Error && error.message.startsWith("READER_"))
        throw error;
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        ["P2002", "P2034"].includes(String(error.code))
      )
        throw new Error("READER_ALREADY_BLOCKED");
      throw error;
    }
  }
}
