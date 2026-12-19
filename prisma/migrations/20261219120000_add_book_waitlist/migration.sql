-- CreateTable
CREATE TABLE "book_waitlist_entries" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "book_id" TEXT NOT NULL,
    "student_id" TEXT,
    "professor_id" TEXT,
    "status" TEXT NOT NULL DEFAULT 'WAITING',
    "position" INTEGER NOT NULL,
    "created_by_librarian_id" TEXT NOT NULL,
    "reserved_copy_id" TEXT,
    "notified_at" DATETIME,
    "pickup_deadline" DATETIME,
    "notification_status" TEXT,
    "notification_attempts" INTEGER NOT NULL DEFAULT 0,
    "notification_failure_reason" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "book_waitlist_entries_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_entries_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_entries_professor_id_fkey" FOREIGN KEY ("professor_id") REFERENCES "professors" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_entries_created_by_librarian_id_fkey" FOREIGN KEY ("created_by_librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_entries_reserved_copy_id_fkey" FOREIGN KEY ("reserved_copy_id") REFERENCES "copies" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "book_waitlist_events" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "book_id" TEXT NOT NULL,
    "entry_id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "librarian_id" TEXT,
    "copy_id" TEXT,
    "loan_id" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "book_waitlist_events_book_id_fkey" FOREIGN KEY ("book_id") REFERENCES "books" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_events_entry_id_fkey" FOREIGN KEY ("entry_id") REFERENCES "book_waitlist_entries" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_events_librarian_id_fkey" FOREIGN KEY ("librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "book_waitlist_events_loan_id_fkey" FOREIGN KEY ("loan_id") REFERENCES "loans" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE INDEX "book_waitlist_entries_book_id_status_position_idx" ON "book_waitlist_entries"("book_id", "status", "position");

-- CreateIndex
CREATE INDEX "book_waitlist_entries_student_id_status_idx" ON "book_waitlist_entries"("student_id", "status");

-- CreateIndex
CREATE INDEX "book_waitlist_entries_professor_id_status_idx" ON "book_waitlist_entries"("professor_id", "status");

-- CreateIndex
CREATE INDEX "book_waitlist_events_book_id_created_at_idx" ON "book_waitlist_events"("book_id", "created_at");

-- CreateIndex
CREATE INDEX "book_waitlist_events_entry_id_created_at_idx" ON "book_waitlist_events"("entry_id", "created_at");

