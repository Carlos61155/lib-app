import { z } from "zod";
import { SearchUsersSchema } from "./user.search.schemas";

export const SearchReadersForBlockSchema = SearchUsersSchema;

export const BlockReaderSchema = z
  .object({
    readerId: z.string().uuid("READER_BLOCK_ID_INVALID"),
    readerType: z.enum(["STUDENT", "PROFESSOR"], {
      message: "READER_BLOCK_TYPE_INVALID",
    }),
    reason: z
      .string()
      .trim()
      .min(1, "READER_BLOCK_REASON_REQUIRED")
      .max(2000, "READER_BLOCK_REASON_TOO_LONG")
      .refine(
        (value) => /[\p{L}\p{N}]/u.test(value),
        "READER_BLOCK_REASON_INVALID",
      ),
  })
  .strict();
