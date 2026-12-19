import { ipcMain } from "electron";
import { requireActiveLibrarian } from "../session/session-store";
import { WaitlistService } from "../waitlist/waitlist.service";
export function registerWaitlistHandlers(service: WaitlistService) {
  ipcMain.handle("waitlist:search-books", async (event, input: unknown) => {
    await requireActiveLibrarian(event);
    return service.searchBooks(input);
  });
  ipcMain.handle("waitlist:list", async (event, bookId: unknown) => {
    await requireActiveLibrarian(event);
    if (typeof bookId !== "string") throw new Error("WAITLIST_BOOK_NOT_FOUND");
    return service.list(bookId);
  });
  ipcMain.handle("waitlist:preview", async (event, input: unknown) => {
    await requireActiveLibrarian(event);
    return service.preview(input);
  });
  ipcMain.handle("waitlist:add", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return service.add(input, librarianId);
  });
  ipcMain.handle("waitlist:remove", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return service.remove(input, librarianId);
  });
  ipcMain.handle("waitlist:list-undelivered", async (event) => {
    await requireActiveLibrarian(event);
    return service.listUndelivered();
  });
}
