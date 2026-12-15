import { prisma } from "../database";

const DAY_MS = 24 * 60 * 60 * 1000;
const DEFAULT_MAX_ATTEMPTS = 5;

type NotificationType = "DUE_SOON" | "OVERDUE";
function localDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function daysBetween(from: Date, to: Date): number {
  const utcFrom = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const utcTo = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((utcTo - utcFrom) / DAY_MS);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

async function findCandidateLoans(today: Date) {
  const through = new Date(today);
  through.setDate(through.getDate() + 3);
  return prisma.loan.findMany({
    where: {
      status: "IN_PROGRESS",
      dueDate: { lte: through },
    },
    select: {
      id: true,
      dueDate: true,
      student: { select: { person: { select: { name: true, email: true } } } },
      professor: {
        select: { person: { select: { name: true, email: true } } },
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

export class LoanNotificationService {
  private running = false;

  async listUndelivered() {
    return prisma.loanNotification.findMany({
      where: { status: { in: ["PENDING", "UNDELIVERED"] } },
      orderBy: [{ createdAt: "desc" }],
      include: {
        loan: {
          select: {
            status: true,
            student: { select: { person: { select: { name: true } } } },
            professor: { select: { person: { select: { name: true } } } },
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
  }

  async checkAndSend(): Promise<{
    sent: number;
    pending: number;
    failed: boolean;
  }> {
    if (this.running) return { sent: 0, pending: 0, failed: false };
    this.running = true;
    let sent = 0;
    let pending = 0;
    let failed = false;
    const attemptedInThisRun = new Set<string>();

    try {
      const today = localDay(new Date());
      const maxAttempts = this.maxAttempts();
      const loans = await findCandidateLoans(today);

      for (const loan of loans) {
        const daysRemaining = daysBetween(today, localDay(loan.dueDate));
        const type: NotificationType =
          daysRemaining < 0 ? "OVERDUE" : "DUE_SOON";
        if (type === "DUE_SOON" && daysRemaining > 3) continue;
        const reader = loan.student?.person ?? loan.professor?.person;
        if (!reader) continue;

        const notification = await prisma.loanNotification.upsert({
          where: {
            loanId_dueDate_type: {
              loanId: loan.id,
              dueDate: loan.dueDate,
              type,
            },
          },
          create: {
            loanId: loan.id,
            dueDate: loan.dueDate,
            type,
            recipient: reader.email,
            status: "PENDING",
          },
          update: {},
        });

        if (
          notification.status === "SENT" ||
          notification.attempts >= maxAttempts
        ) {
          if (notification.status !== "SENT") pending++;
          continue;
        }
        attemptedInThisRun.add(notification.id);

        if (!isValidEmail(reader.email)) {
          await prisma.loanNotification.update({
            where: { id: notification.id },
            data: {
              recipient: reader.email,
              status: "PENDING",
              failureReason: "Leitor sem e-mail válido cadastrado.",
            },
          });
          pending++;
          continue;
        }

        try {
          await this.sendEmail({
            to: reader.email,
            readerName: reader.name,
            bookTitle: loan.copy.book.title,
            inventoryCode: loan.copy.inventoryCode,
            dueDate: loan.dueDate,
            type,
            daysRemaining,
            daysOverdue: Math.max(0, -daysRemaining),
          });
          await prisma.loanNotification.update({
            where: { id: notification.id },
            data: {
              recipient: reader.email,
              status: "SENT",
              attempts: { increment: 1 },
              lastAttemptAt: new Date(),
              sentAt: new Date(),
              failureReason: null,
            },
          });
          sent++;
        } catch (error) {
          const attempts = notification.attempts + 1;
          const reason = error instanceof Error ? error.message : String(error);
          await prisma.loanNotification.update({
            where: { id: notification.id },
            data: {
              recipient: reader.email,
              attempts,
              lastAttemptAt: new Date(),
              status: attempts >= maxAttempts ? "UNDELIVERED" : "PENDING",
              failureReason: reason.slice(0, 1000),
            },
          });
          pending++;
          failed = true;
        }
      }

      const retryable = await prisma.loanNotification.findMany({
        where: { status: "PENDING", attempts: { gt: 0, lt: maxAttempts } },
        include: {
          loan: {
            select: {
              status: true,
              dueDate: true,
              student: {
                select: { person: { select: { name: true, email: true } } },
              },
              professor: {
                select: { person: { select: { name: true, email: true } } },
              },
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
      for (const notification of retryable) {
        if (attemptedInThisRun.has(notification.id)) continue;
        if (notification.loan.status !== "IN_PROGRESS") continue;
        if (
          notification.loan.dueDate.getTime() !== notification.dueDate.getTime()
        )
          continue;
        const reader =
          notification.loan.student?.person ??
          notification.loan.professor?.person;
        if (!reader || !isValidEmail(reader.email)) continue;
        try {
          const daysRemaining = daysBetween(
            today,
            localDay(notification.dueDate),
          );
          await this.sendEmail({
            to: reader.email,
            readerName: reader.name,
            bookTitle: notification.loan.copy.book.title,
            inventoryCode: notification.loan.copy.inventoryCode,
            dueDate: notification.dueDate,
            type: notification.type,
            daysRemaining,
            daysOverdue: Math.max(0, -daysRemaining),
          });
          await prisma.loanNotification.update({
            where: { id: notification.id },
            data: {
              recipient: reader.email,
              status: "SENT",
              attempts: { increment: 1 },
              lastAttemptAt: new Date(),
              sentAt: new Date(),
              failureReason: null,
            },
          });
          sent++;
          pending = Math.max(0, pending - 1);
        } catch (error) {
          const attempts = notification.attempts + 1;
          await prisma.loanNotification.update({
            where: { id: notification.id },
            data: {
              recipient: reader.email,
              attempts,
              lastAttemptAt: new Date(),
              status: attempts >= maxAttempts ? "UNDELIVERED" : "PENDING",
              failureReason: (error instanceof Error
                ? error.message
                : String(error)
              ).slice(0, 1000),
            },
          });
          failed = true;
        }
      }
      return { sent, pending, failed };
    } finally {
      this.running = false;
    }
  }

  private maxAttempts(): number {
    const configured = Number(process.env.BREVO_MAX_ATTEMPTS);
    return Number.isInteger(configured) && configured > 0
      ? configured
      : DEFAULT_MAX_ATTEMPTS;
  }

  private async sendEmail(input: {
    to: string;
    readerName: string;
    bookTitle: string;
    inventoryCode: string;
    dueDate: Date;
    type: NotificationType;
    daysRemaining: number;
    daysOverdue: number;
  }): Promise<void> {
    const apiKey = process.env.BREVO_API_KEY;
    const senderEmail = process.env.BREVO_SENDER_EMAIL;
    const senderName = process.env.BREVO_SENDER_NAME || "Biblioteca";
    if (!apiKey || !senderEmail) throw new Error("BREVO_NOT_CONFIGURED");

    const formattedDueDate = new Intl.DateTimeFormat("pt-BR").format(
      input.dueDate,
    );
    const subject =
      input.type === "OVERDUE"
        ? `Empréstimo em atraso: ${input.bookTitle}`
        : `Devolução próxima: ${input.bookTitle}`;
    const detail =
      input.type === "OVERDUE"
        ? `Este empréstimo está em atraso há ${input.daysOverdue} dia(s). Enquanto houver atraso, você fica impedido(a) de realizar novos empréstimos e renovações.`
        : `Faltam ${input.daysRemaining} dia(s) para a devolução.`;
    const htmlContent = `<p>Olá, ${escapeHtml(input.readerName)}.</p><p>${escapeHtml(detail)}</p><ul><li>Livro: ${escapeHtml(input.bookTitle)}</li><li>Código de tombo: ${escapeHtml(input.inventoryCode)}</li><li>Data prevista para devolução: ${formattedDueDate}</li></ul>`;

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: input.to, name: input.readerName }],
        subject,
        htmlContent,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 700);
      throw new Error(`BREVO_HTTP_${response.status}:${detail}`);
    }
  }
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]!,
  );
}
