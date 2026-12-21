import { prisma } from "../database";
import {
  SearchHighDemandBooksSchema,
  UpdateBookDemandRuleSchema,
} from "./book-demand.schemas";

const DAY_MS = 24 * 60 * 60 * 1000;

function utcDay(value: string) {
  return new Date(`${value}T00:00:00.000Z`);
}

function defaultPeriod() {
  const end = new Date();
  end.setUTCHours(0, 0, 0, 0);
  const start = new Date(end.getTime() - 89 * DAY_MS);
  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

export class BookDemandService {
  async getRule() {
    return prisma.bookDemandRule.findUnique({
      where: { id: 1 },
      select: { maxCopies: true, minPressure: true },
    });
  }

  async updateRule(input: unknown) {
    const parsed = UpdateBookDemandRuleSchema.safeParse(input);
    if (!parsed.success) throw new Error("BOOK_DEMAND_RULE_INVALID");
    return prisma.bookDemandRule.upsert({
      where: { id: 1 },
      create: { id: 1, ...parsed.data },
      update: parsed.data,
      select: { maxCopies: true, minPressure: true },
    });
  }

  async search(input: unknown) {
    const parsed = SearchHighDemandBooksSchema.safeParse(input);
    if (!parsed.success) throw new Error("BOOK_DEMAND_FILTERS_INVALID");
    const { startDate, endDate } = parsed.data;
    const start = utcDay(startDate);
    const end = utcDay(endDate);
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const days = Math.floor((end.getTime() - start.getTime()) / DAY_MS) + 1;
    if (start > end) throw new Error("BOOK_DEMAND_DATE_ORDER_INVALID");
    if (days < 1 || days > 365) throw new Error("BOOK_DEMAND_PERIOD_INVALID");
    if (end > today) throw new Error("BOOK_DEMAND_END_DATE_FUTURE");

    const books = await prisma.book.findMany({
      where: { isActive: true, copies: { some: {} } },
      select: {
        id: true,
        title: true,
        authors: {
          select: { author: { select: { name: true } } },
          orderBy: { author: { name: "asc" } },
        },
        copies: {
          select: {
            status: true,
            loans: {
              where: {
                loanDate: { gte: start, lt: new Date(end.getTime() + DAY_MS) },
                status: { not: "CANCELLED" },
              },
              select: { id: true },
            },
          },
        },
        waitlistEntries: { where: { status: "WAITING" }, select: { id: true } },
      },
    });

    const registeredCopyCount = await prisma.copy.count();
    if (registeredCopyCount === 0) throw new Error("BOOK_DEMAND_NO_COPIES");
    const rule = await this.getRule();
    if (!rule) throw new Error("BOOK_DEMAND_RULES_NOT_DEFINED");

    return books
      .map((book) => {
        const totalCopies = book.copies.length;
        const waitingReaders = book.waitlistEntries.length;
        const periodLoans = book.copies.reduce(
          (total, copy) => total + copy.loans.length,
          0,
        );
        const demand = waitingReaders + periodLoans;
        const pressure = Math.round((demand / totalCopies) * 100) / 100;
        return {
          id: book.id,
          title: book.title,
          authors: book.authors.map(({ author }) => author.name),
          totalCopies,
          availableCopies: book.copies.filter(
            ({ status }) => status === "AVAILABLE",
          ).length,
          loanedCopies: book.copies.filter(
            ({ status }) => status === "LOANED" || status === "BORROWED",
          ).length,
          reservedCopies: book.copies.filter(
            ({ status }) => status === "RESERVED",
          ).length,
          waitingReaders,
          periodLoans,
          pressure,
        };
      })
      .filter(
        (book) =>
          book.totalCopies <= rule.maxCopies &&
          book.pressure >= rule.minPressure,
      )
      .sort(
        (a, b) =>
          b.pressure - a.pressure ||
          b.waitingReaders - a.waitingReaders ||
          a.title.localeCompare(b.title),
      );
  }

  async searchWithDefaultPeriod(input: unknown) {
    const period = defaultPeriod();
    if (input === undefined)
      return { period, books: await this.search(period) };
    return { period, books: await this.search(input) };
  }
}
