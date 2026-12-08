import { z } from "zod";

export const UserDetailsSchema = z
  .object({
    readerId: z.string().uuid("USER_DETAILS_ID_INVALID"),
    readerType: z.enum(["STUDENT", "PROFESSOR"], {
      message: "USER_DETAILS_TYPE_INVALID",
    }),
  })
  .strict();
