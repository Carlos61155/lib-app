import { ipcMain } from "electron";
import { UserService } from "../user/user.service";
import { requireActiveLibrarian } from "../session/session-store";
import { ReaderUnlockService } from "../user/unlock.service";

export function registerUserHandlers(
  userService: UserService,
  unlockService: ReaderUnlockService,
): void {
  ipcMain.handle("user:search", async (event, filters: unknown) => {
    await requireActiveLibrarian(event);
    return userService.searchUsers(filters);
  });

  ipcMain.handle("user:details", async (event, input: unknown) => {
    await requireActiveLibrarian(event);
    return userService.getUserDetails(input);
  });

  ipcMain.handle("user:search-blocked", async (event, filters: unknown) => {
    await requireActiveLibrarian(event);
    return unlockService.searchBlockedReaders(filters);
  });

  ipcMain.handle("user:unlock", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return unlockService.unlockReader(input, librarianId);
  });
}
