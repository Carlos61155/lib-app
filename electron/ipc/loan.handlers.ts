import { ipcMain } from "electron";
import { requireActiveLibrarian } from "../session/session-store";
import { LoanRuleService } from "../loan/loan-rules/loan.rules.service";
import { LoanService } from "../loan/loan.service";

export function registerLoanHandlers(
  loanRuleService: LoanRuleService,
  loanService: LoanService,
): void {
  ipcMain.handle("loan-rules:list", async (event) => {
    await requireActiveLibrarian(event);
    return loanRuleService.listRules();
  });

  ipcMain.handle("loan-rules:update", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return loanRuleService.updateRule(input, librarianId);
  });

  ipcMain.handle("loan:create", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return loanService.createLoan(input, librarianId);
  });

  ipcMain.handle("loan:return-copy", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return loanService.returnCopy(input, librarianId);
  });

  ipcMain.handle("loan:renew-copy", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return loanService.renewCopy(input, librarianId);
  });

  ipcMain.handle("loan:search-ongoing", async (event, filters: unknown) => {
    await requireActiveLibrarian(event);
    return loanService.searchOngoingLoans(filters);
  });

  ipcMain.handle("loan:search-overdue", async (event, filters: unknown) => {
    await requireActiveLibrarian(event);
    return loanService.searchOverdueLoans(filters);
  });

  ipcMain.handle("loan:update-due-date", async (event, input: unknown) => {
    const librarianId = await requireActiveLibrarian(event);
    return loanService.updateDueDate(input, librarianId);
  });
}
