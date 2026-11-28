CREATE TABLE "reader_unlock_logs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "student_id" TEXT,
    "professor_id" TEXT,
    "librarian_id" TEXT NOT NULL,
    "blocked_at" DATETIME NOT NULL,
    "unlocked_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "reader_unlock_logs_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reader_unlock_logs_professor_id_fkey" FOREIGN KEY ("professor_id") REFERENCES "professors" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reader_unlock_logs_librarian_id_fkey" FOREIGN KEY ("librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE INDEX "reader_unlock_logs_student_id_unlocked_at_idx" ON "reader_unlock_logs"("student_id", "unlocked_at");
CREATE INDEX "reader_unlock_logs_professor_id_unlocked_at_idx" ON "reader_unlock_logs"("professor_id", "unlocked_at");
CREATE INDEX "reader_unlock_logs_librarian_id_unlocked_at_idx" ON "reader_unlock_logs"("librarian_id", "unlocked_at");
