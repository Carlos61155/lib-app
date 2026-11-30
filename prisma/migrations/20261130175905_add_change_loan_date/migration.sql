-- CreateTable
CREATE TABLE "loan_due_date_changes" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "loan_id" TEXT NOT NULL,
    "librarian_id" TEXT NOT NULL,
    "previous_due_date" DATETIME NOT NULL,
    "new_due_date" DATETIME NOT NULL,
    "reason" TEXT NOT NULL,
    "changed_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "loan_due_date_changes_loan_id_fkey" FOREIGN KEY ("loan_id") REFERENCES "loans" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "loan_due_date_changes_librarian_id_fkey" FOREIGN KEY ("librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "loan_due_date_changes_loan_id_changed_at_idx" ON "loan_due_date_changes"("loan_id", "changed_at");

-- CreateIndex
CREATE INDEX "loan_due_date_changes_librarian_id_changed_at_idx" ON "loan_due_date_changes"("librarian_id", "changed_at");
