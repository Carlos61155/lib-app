import { ipcMain } from "electron";
import { requireActiveLibrarian } from "../session/session-store";
import { BookDemandService } from "../book-demand/book-demand.service";

export function registerBookDemandHandlers(service: BookDemandService) {
  ipcMain.handle("book-demand:search", async (event, input: unknown) => {
    await requireActiveLibrarian(event);
    return service.searchWithDefaultPeriod(input);
  });
  ipcMain.handle("book-demand:get-rule", async (event) => {
    await requireActiveLibrarian(event);
    return service.getRule();
  });
  ipcMain.handle("book-demand:update-rule", async (event, input: unknown) => {
    await requireActiveLibrarian(event);
    return service.updateRule(input);
  });
}
