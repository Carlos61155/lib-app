import { z } from "zod";

const localDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "LOAN_DUE_DATE_INVALID")
  .refine((value) => {
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }, "LOAN_DUE_DATE_INVALID");

export const SearchOngoingLoansSchema = z
  .object({
    name: z.string().trim().max(120).optional(),
    registrationNumber: z.string().trim().max(40).optional(),
    inventoryCode: z.string().trim().max(40).optional(),
    title: z.string().trim().max(180).optional(),
  })
  .strict();

export const UpdateLoanDueDateSchema = z
  .object({
    loanId: z.string().uuid("LOAN_ID_INVALID"),
    newDueDate: localDate,
    reason: z
      .string()
      .trim()
      .min(10, "LOAN_DUE_DATE_REASON_INVALID")
      .max(500, "LOAN_DUE_DATE_REASON_INVALID")
      .refine((value) => /[\p{L}\p{N}]/u.test(value), {
        message: "LOAN_DUE_DATE_REASON_INVALID",
      }),
  })
  .strict();
