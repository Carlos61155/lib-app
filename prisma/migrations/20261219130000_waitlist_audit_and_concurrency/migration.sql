-- CreateTable
CREATE TABLE "book_waitlist_notification_attempts" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "entry_id" TEXT NOT NULL,
    "attempt_number" INTEGER NOT NULL,
    "status" TEXT NOT NULL,
    "recipient" TEXT NOT NULL,
    "failure_reason" TEXT,
    "attempted_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "book_waitlist_notification_attempts_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "book_waitlist_entries" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "book_waitlist_notification_attempts_status_attempted_at_idx" ON "book_waitlist_notification_attempts"("status", "attempted_at");

-- CreateIndex
CREATE UNIQUE INDEX "book_waitlist_notification_attempts_entry_id_attempt_number_key" ON "book_waitlist_notification_attempts"("entry_id", "attempt_number");


-- Enforce one active queue entry per reader and book, including concurrent requests.
CREATE UNIQUE INDEX "book_waitlist_active_student_unique"
ON "book_waitlist_entries"("book_id", "student_id")
WHERE "student_id" IS NOT NULL AND "status" IN ('WAITING', 'RESERVED');

CREATE UNIQUE INDEX "book_waitlist_active_professor_unique"
ON "book_waitlist_entries"("book_id", "professor_id")
WHERE "professor_id" IS NOT NULL AND "status" IN ('WAITING', 'RESERVED');
