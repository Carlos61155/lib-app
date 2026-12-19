import z from "zod";
export const SearchWaitlistBooksSchema = z
  .object({ query: z.string().trim().min(1).max(200) })
  .strict();
export const PreviewWaitlistEntrySchema = z
  .object({
    bookId: z.string().uuid(),
    registrationNumber: z.string().trim().min(1).max(40),
  })
  .strict();
export const AddWaitlistEntrySchema = PreviewWaitlistEntrySchema;
export const RemoveWaitlistEntrySchema = z
  .object({ entryId: z.string().uuid(), confirmed: z.literal(true) })
  .strict();
