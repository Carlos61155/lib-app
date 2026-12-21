import z from "zod";

const dateOnly = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "DATE_INVALID")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  }, "DATE_INVALID");

export const SearchHighDemandBooksSchema = z
  .object({
    startDate: dateOnly,
    endDate: dateOnly,
  })
  .strict();

export const UpdateBookDemandRuleSchema = z
  .object({
    maxCopies: z.number().int().min(1).max(100_000),
    minPressure: z.number().finite().min(0).max(1_000_000),
  })
  .strict();
