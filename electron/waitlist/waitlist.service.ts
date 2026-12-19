import { Prisma } from "../generated/prisma/client";
import { prisma } from "../database";
import {
  AddWaitlistEntrySchema,
  PreviewWaitlistEntrySchema,
  RemoveWaitlistEntrySchema,
  SearchWaitlistBooksSchema,
} from "./waitlist.schemas";
const emailValid = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
const oneDay = 86400000;
export class WaitlistService {
  private processing = false;
  async searchBooks(input: unknown) {
    const p = SearchWaitlistBooksSchema.safeParse(input);
    if (!p.success) throw new Error("WAITLIST_SEARCH_INVALID");
    const q = p.data.query;
    const books = await prisma.book.findMany({
      where: {
        isActive: true,
        copies: { some: {} },
        OR: [
          { title: { contains: q } },
          { isbn: { contains: q } },
          { authors: { some: { author: { name: { contains: q } } } } },
        ],
      },
      select: {
        id: true,
        title: true,
        isbn: true,
        authors: { select: { author: { select: { name: true } } } },
        copies: { select: { status: true } },
      },
      take: 50,
      orderBy: { title: "asc" },
    });
    return books.map((b) => ({
      id: b.id,
      title: b.title,
      isbn: b.isbn,
      authors: b.authors,
      hasAvailableCopy: b.copies.some((c) => c.status === "AVAILABLE"),
    }));
  }
  async list(bookId: string) {
    if (
      !(await prisma.book.findUnique({
        where: { id: bookId },
        select: { id: true },
      }))
    )
      throw new Error("WAITLIST_BOOK_NOT_FOUND");
    return prisma.bookWaitlistEntry.findMany({
      where: { bookId, status: { in: ["WAITING", "RESERVED"] } },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
      include: {
        student: {
          include: { person: { select: { name: true, email: true } } },
        },
        professor: {
          include: { person: { select: { name: true, email: true } } },
        },
      },
    });
  }

  private async isReaderImpeded(
    tx: Prisma.TransactionClient,
    entry: { studentId: string | null; professorId: string | null },
  ) {
    const student = Boolean(entry.studentId);
    const readerId = entry.studentId ?? entry.professorId;
    if (!readerId) return true;
    const reader = student
      ? await tx.student.findUnique({
          where: { id: readerId },
          select: { isActive: true },
        })
      : await tx.professor.findUnique({
          where: { id: readerId },
          select: { isActive: true },
        });
    if (!reader?.isActive) return true;
    const where = student ? { studentId: readerId } : { professorId: readerId };
    if (
      await tx.readerBlock.findFirst({
        where: { ...where, unblockedAt: null },
        select: { id: true },
      })
    )
      return true;
    const profile = student ? "STUDENT" : "PROFESSOR";
    const rule = await tx.loanRule.findUnique({
      where: { profile },
      select: { maxSimultaneousLoans: true },
    });
    if (!rule) return true;
    const loans = await tx.loan.findMany({
      where: { ...where, status: "IN_PROGRESS" },
      select: { dueDate: true },
    });
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return (
      loans.some((loan) => loan.dueDate < today) ||
      loans.length >= rule.maxSimultaneousLoans
    );
  }

  private async promoteNext(
    tx: Prisma.TransactionClient,
    bookId: string,
    copyId: string,
    loanId?: string,
    librarianId?: string,
  ) {
    let next = await tx.bookWaitlistEntry.findFirst({
      where: { bookId, status: "WAITING" },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    });
    while (next) {
      if (await this.isReaderImpeded(tx, next)) {
        await tx.bookWaitlistEntry.update({
          where: { id: next.id },
          data: { status: "BLOCKED" },
        });
        await tx.bookWaitlistEvent.create({
          data: { bookId, entryId: next.id, librarianId, type: "BLOCKING" },
        });
        await tx.bookWaitlistEntry.updateMany({
          where: { bookId, status: "WAITING", position: { gt: next.position } },
          data: { position: { decrement: 1 } },
        });
        next = await tx.bookWaitlistEntry.findFirst({
          where: { bookId, status: "WAITING" },
          orderBy: [{ position: "asc" }, { createdAt: "asc" }],
        });
        continue;
      }
      const deadline = new Date(Date.now() + oneDay);
      await tx.copy.update({
        where: { id: copyId },
        data: { status: "RESERVED" },
      });
      await tx.bookWaitlistEntry.update({
        where: { id: next.id },
        data: {
          status: "RESERVED",
          reservedCopyId: copyId,
          notifiedAt: new Date(),
          pickupDeadline: deadline,
          notificationStatus: "PENDING",
        },
      });
      await tx.bookWaitlistEvent.create({
        data: {
          bookId,
          entryId: next.id,
          librarianId,
          copyId,
          loanId,
          type: "NOTIFICATION",
        },
      });
      return next.id;
    }
    await tx.copy.update({
      where: { id: copyId },
      data: { status: "AVAILABLE" },
    });
    return null;
  }

  private async compactPositions(tx: Prisma.TransactionClient, bookId: string) {
    const active = await tx.bookWaitlistEntry.findMany({
      where: { bookId, status: { in: ["WAITING", "RESERVED"] } },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
      select: { id: true },
    });
    for (const [index, entry] of active.entries())
      await tx.bookWaitlistEntry.update({
        where: { id: entry.id },
        data: { position: index + 1 },
      });
  }

  async promoteReturnedCopy(
    tx: Prisma.TransactionClient,
    bookId: string,
    copyId: string,
    loanId: string,
    librarianId: string,
  ) {
    await this.compactPositions(tx, bookId);
    const book = await tx.book.findUnique({
      where: { id: bookId },
      select: { isActive: true },
    });
    const next = book?.isActive
      ? await this.promoteNext(tx, bookId, copyId, loanId, librarianId)
      : null;
    if (!book?.isActive)
      await tx.copy.update({
        where: { id: copyId },
        data: { status: "AVAILABLE" },
      });
    await this.compactPositions(tx, bookId);
    return next;
  }

  async notifyReservedEntry(entryId: string) {
    await this.sendNotification(entryId);
  }
  private async validate(
    bookId: string,
    registrationNumber: string,
    tx: Prisma.TransactionClient,
  ) {
    const book = await tx.book.findUnique({
      where: { id: bookId },
      include: { copies: { select: { status: true } } },
    });
    if (!book) throw new Error("WAITLIST_BOOK_NOT_FOUND");
    if (!book.isActive) throw new Error("WAITLIST_BOOK_INACTIVE");
    if (!book.copies.length) throw new Error("WAITLIST_NO_COPIES");
    if (book.copies.some((c) => c.status === "AVAILABLE"))
      throw new Error("WAITLIST_BOOK_AVAILABLE");
    const student = await tx.student.findUnique({
      where: { registrationNumber },
      include: { person: { select: { name: true, email: true } } },
    });
    const professor = student
      ? null
      : await tx.professor.findUnique({
          where: { registrationNumber },
          include: { person: { select: { name: true, email: true } } },
        });
    const reader = student ?? professor;
    const type = student ? "STUDENT" : "PROFESSOR";
    if (!reader) throw new Error("WAITLIST_READER_NOT_FOUND");
    if (!reader.isActive) throw new Error("WAITLIST_READER_BLOCKED");
    const filter = student
      ? { studentId: reader.id }
      : { professorId: reader.id };
    if (
      await tx.readerBlock.findFirst({
        where: { ...filter, unblockedAt: null },
        select: { id: true },
      })
    )
      throw new Error("WAITLIST_READER_BLOCKED");
    if (!emailValid(reader.person.email))
      throw new Error("WAITLIST_EMAIL_INVALID");
    if (
      await tx.bookWaitlistEntry.findFirst({
        where: { bookId, ...filter, status: { in: ["WAITING", "RESERVED"] } },
      })
    )
      throw new Error("WAITLIST_DUPLICATE");
    const position =
      (await tx.bookWaitlistEntry.count({
        where: { bookId, status: { in: ["WAITING", "RESERVED"] } },
      })) + 1;
    return {
      book: { id: book.id, title: book.title },
      reader: {
        id: reader.id,
        name: reader.person.name,
        email: reader.person.email,
        registrationNumber,
        type,
      },
      position,
      filter,
    };
  }
  async preview(input: unknown) {
    const p = PreviewWaitlistEntrySchema.safeParse(input);
    if (!p.success) throw new Error("WAITLIST_INPUT_INVALID");
    const { filter, ...result } = await prisma.$transaction((tx) =>
      this.validate(p.data.bookId, p.data.registrationNumber, tx),
    );
    void filter;
    return result;
  }
  async add(input: unknown, librarianId: string) {
    const p = AddWaitlistEntrySchema.safeParse(input);
    if (!p.success) throw new Error("WAITLIST_INPUT_INVALID");
    try {
      return await prisma.$transaction(
        async (tx) => {
          const c = await this.validate(
            p.data.bookId,
            p.data.registrationNumber,
            tx,
          );
          const entry = await tx.bookWaitlistEntry.create({
            data: {
              bookId: p.data.bookId,
              ...c.filter,
              position: c.position,
              createdByLibrarianId: librarianId,
            },
          });
          await tx.bookWaitlistEvent.create({
            data: {
              bookId: p.data.bookId,
              entryId: entry.id,
              librarianId,
              type: "INCLUSION",
            },
          });
          return { ...entry, book: c.book, reader: c.reader };
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
    } catch (e) {
      if (e instanceof Error && e.message.startsWith("WAITLIST_")) throw e;
      if (
        typeof e === "object" &&
        e !== null &&
        "code" in e &&
        (e.code === "P2002" || e.code === "SQLITE_CONSTRAINT_UNIQUE")
      )
        throw new Error("WAITLIST_DUPLICATE");
      if (
        typeof e === "object" &&
        e !== null &&
        "code" in e &&
        e.code === "P2034"
      )
        throw new Error("WAITLIST_CONCURRENT_UPDATE_RETRY");
      throw new Error("WAITLIST_ADD_FAILED");
    }
  }
  async remove(input: unknown, librarianId: string) {
    const p = RemoveWaitlistEntrySchema.safeParse(input);
    if (!p.success) throw new Error("WAITLIST_INPUT_INVALID");
    const result = await prisma.$transaction(async (tx) => {
      const e = await tx.bookWaitlistEntry.findUnique({
        where: { id: p.data.entryId },
      });
      if (!e || !["WAITING", "RESERVED"].includes(e.status))
        throw new Error("WAITLIST_ENTRY_NOT_FOUND");
      await tx.bookWaitlistEntry.update({
        where: { id: e.id },
        data: { status: "REMOVED" },
      });
      await tx.bookWaitlistEvent.create({
        data: {
          bookId: e.bookId,
          entryId: e.id,
          librarianId,
          copyId: e.reservedCopyId,
          type: "REMOVAL",
        },
      });
      await this.compactPositions(tx, e.bookId);
      const next = e.reservedCopyId
        ? await this.promoteNext(
            tx,
            e.bookId,
            e.reservedCopyId,
            undefined,
            librarianId,
          )
        : null;
      await this.compactPositions(tx, e.bookId);
      return { success: true, next };
    });
    if (result.next) await this.sendNotification(result.next);
    return { success: true };
  }
  async onCopyReturned(copyId: string, loanId: string, librarianId?: string) {
    const reserved = await prisma.$transaction(async (tx) => {
      const copy = await tx.copy.findUnique({
        where: { id: copyId },
        select: { id: true, bookId: true, status: true },
      });
      if (!copy) throw new Error("WAITLIST_COPY_NOT_FOUND");
      if (copy.status === "RESERVED") return null;
      await this.compactPositions(tx, copy.bookId);
      const next = await this.promoteNext(
        tx,
        copy.bookId,
        copyId,
        loanId,
        librarianId,
      );
      await this.compactPositions(tx, copy.bookId);
      return next;
    });
    if (reserved) await this.sendNotification(reserved);
  }
  private async sendNotification(entryId: string) {
    const e = await prisma.bookWaitlistEntry.findUnique({
      where: { id: entryId },
      include: {
        book: { select: { title: true } },
        student: { include: { person: true } },
        professor: { include: { person: true } },
      },
    });
    if (!e) return;
    const reader = e.student?.person ?? e.professor?.person;
    if (!reader) return;
    if (
      e.status !== "RESERVED" ||
      e.notificationStatus === "SENT" ||
      e.notificationStatus === "UNDELIVERED"
    )
      return;
    const claimed = await prisma.bookWaitlistEntry.updateMany({
      where: {
        id: e.id,
        status: "RESERVED",
        notificationStatus: "PENDING",
        notificationAttempts: e.notificationAttempts,
      },
      data: { notificationStatus: "SENDING" },
    });
    if (claimed.count !== 1) return;
    const attemptNumber = e.notificationAttempts + 1;
    const attemptedAt = new Date();
    let failureReason: string | null = null;
    let sent = false;
    try {
      if (!emailValid(reader.email)) throw new Error("WAITLIST_EMAIL_INVALID");
      const key = process.env.BREVO_API_KEY,
        sender = process.env.BREVO_SENDER_EMAIL;
      if (!key || !sender) throw new Error("BREVO_NOT_CONFIGURED");
      const deadline = e.pickupDeadline ?? new Date(Date.now() + oneDay);
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": key,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: {
            name: process.env.BREVO_SENDER_NAME || "Biblioteca",
            email: sender,
          },
          to: [{ email: reader.email, name: reader.name }],
          subject: `Exemplar disponível: ${e.book.title}`,
          htmlContent: `<p>Olá, ${html(reader.name)}.</p><p>O livro <strong>${html(e.book.title)}</strong> está reservado para você. Retire até ${deadline.toLocaleString("pt-BR")}.</p>`,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok)
        throw new Error(
          `BREVO_HTTP_${res.status}:${(await res.text()).slice(0, 500)}`,
        );
      sent = true;
    } catch (err) {
      failureReason = String(err).slice(0, 1000);
    }
    const max = Number(process.env.BREVO_MAX_ATTEMPTS) || 5;
    const status = sent
      ? "SENT"
      : attemptNumber >= max
        ? "UNDELIVERED"
        : "PENDING";
    await prisma.$transaction(async (tx) => {
      const current = await tx.bookWaitlistEntry.findUnique({
        where: { id: e.id },
        select: { status: true },
      });
      if (current?.status !== "RESERVED") return;
      await tx.bookWaitlistNotificationAttempt.create({
        data: {
          entryId: e.id,
          attemptNumber,
          status,
          recipient: reader.email,
          failureReason,
          attemptedAt,
        },
      });
      await tx.bookWaitlistEntry.update({
        where: { id: e.id },
        data: {
          notificationStatus: status,
          notificationAttempts: attemptNumber,
          notificationFailureReason: failureReason,
        },
      });
    });
  }
  async listUndelivered() {
    return prisma.bookWaitlistEntry.findMany({
      where: { notificationStatus: "UNDELIVERED" },
      include: {
        book: { select: { title: true } },
        student: {
          include: { person: { select: { name: true, email: true } } },
        },
        professor: {
          include: { person: { select: { name: true, email: true } } },
        },
        notificationAttemptLogs: { orderBy: { attemptNumber: "asc" } },
      },
    });
  }
  async process() {
    if (this.processing) return;
    this.processing = true;
    const now = new Date();
    try {
      await prisma.bookWaitlistEntry.updateMany({
        where: {
          status: "RESERVED",
          notificationStatus: "SENDING",
          updatedAt: { lt: new Date(Date.now() - 10 * 60 * 1000) },
        },
        data: { notificationStatus: "PENDING" },
      });
      const exp = await prisma.bookWaitlistEntry.findMany({
        where: { status: "RESERVED", pickupDeadline: { lte: now } },
        select: { id: true },
      });
      for (const row of exp) {
        let nextId: string | null = null;
        await prisma.$transaction(async (tx) => {
          const e = await tx.bookWaitlistEntry.findUnique({
            where: { id: row.id },
          });
          if (!e || e.status !== "RESERVED") return;
          await tx.bookWaitlistEntry.update({
            where: { id: e.id },
            data: { status: "EXPIRED" },
          });
          await tx.bookWaitlistEvent.create({
            data: {
              bookId: e.bookId,
              entryId: e.id,
              copyId: e.reservedCopyId,
              type: "EXPIRATION",
            },
          });
          if (e.reservedCopyId) {
            await this.compactPositions(tx, e.bookId);
            nextId =
              (await this.promoteNext(tx, e.bookId, e.reservedCopyId)) ?? null;
            await this.compactPositions(tx, e.bookId);
          }
        });
        if (nextId) await this.sendNotification(nextId);
      }
      const pending = await prisma.bookWaitlistEntry.findMany({
        where: {
          status: "RESERVED",
          notificationStatus: "PENDING",
          notificationAttempts: {
            lt: Number(process.env.BREVO_MAX_ATTEMPTS) || 5,
          },
        },
        select: { id: true },
      });
      for (const e of pending) await this.sendNotification(e.id);
    } finally {
      this.processing = false;
    }
  }
}
function html(s: string) {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );
}
