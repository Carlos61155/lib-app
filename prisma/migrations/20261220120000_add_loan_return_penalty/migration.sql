ALTER TABLE "loans" ADD COLUMN "overdue_days" INTEGER;
ALTER TABLE "loans" ADD COLUMN "penalty_days" INTEGER;
ALTER TABLE "loans" ADD COLUMN "returned_by_librarian_id" TEXT REFERENCES "librarians"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "loans" ADD COLUMN "blocking_days_per_overdue_day_at_loan" INTEGER NOT NULL DEFAULT 2;
