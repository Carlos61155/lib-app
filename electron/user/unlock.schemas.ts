import { z } from "zod";

export const SearchBlockedReadersSchema = z
  .object({
    name: z.string().trim().min(2, "UNLOCK_NAME_TOO_SHORT").max(120).optional(),
    registrationNumber: z.string().trim().min(1).max(40).optional(),
    cpf: z
      .string()
      .trim()
      .regex(/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/, "UNLOCK_CPF_INVALID")
      .transform((value) => value.replace(/[.-]/g, ""))
      .optional(),
    type: z.enum(["STUDENT", "PROFESSOR"]).optional(),
  })
  .strict()
  .refine(
    (filters) =>
      Boolean(filters.name || filters.registrationNumber || filters.cpf),
    {
      message: "UNLOCK_SEARCH_CRITERIA_REQUIRED",
    },
  );

export const UnlockReaderSchema = z
  .object({
    readerId: z.string().uuid("UNLOCK_READER_ID_INVALID"),
    readerType: z.enum(["STUDENT", "PROFESSOR"], {
      message: "UNLOCK_READER_TYPE_INVALID",
    }),
  })
  .strict();
