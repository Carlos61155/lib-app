CREATE TABLE "loan_renewals" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "loan_id" TEXT NOT NULL,
    "librarian_id" TEXT NOT NULL,
    "previous_due_date" DATETIME NOT NULL,
    "new_due_date" DATETIME NOT NULL,
    "renewed_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "loan_renewals_loan_id_fkey" FOREIGN KEY ("loan_id") REFERENCES "loans" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "loan_renewals_librarian_id_fkey" FOREIGN KEY ("librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE INDEX "loan_renewals_loan_id_renewed_at_idx" ON "loan_renewals"("loan_id", "renewed_at");
CREATE INDEX "loan_renewals_librarian_id_renewed_at_idx" ON "loan_renewals"("librarian_id", "renewed_at");
