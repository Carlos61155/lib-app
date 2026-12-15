import { ipcMain } from "electron";
import { requireActiveLibrarian } from "../session/session-store";
import { LoanNotificationService } from "../loan/loan-notification.service";

export function registerLoanNotificationHandlers(
  service: LoanNotificationService,
): void {
  ipcMain.handle("loan-notifications:list-undelivered", async (event) => {
    await requireActiveLibrarian(event);
    return service.listUndelivered();
  });
}
