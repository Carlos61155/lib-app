/*
  Warnings:

  - Existing reader block and unlock history is migrated into `reader_blocks` below.

*/
-- DropIndex
DROP INDEX "reader_unlock_logs_librarian_id_unlocked_at_idx";

-- DropIndex
DROP INDEX "reader_unlock_logs_professor_id_unlocked_at_idx";

-- DropIndex
DROP INDEX "reader_unlock_logs_student_id_unlocked_at_idx";

-- CreateTable
CREATE TABLE "reader_blocks" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "student_id" TEXT,
    "professor_id" TEXT,
    "source" TEXT NOT NULL,
    "created_by_librarian_id" TEXT,
    "ended_by_librarian_id" TEXT,
    "blocked_at" DATETIME NOT NULL,
    "unblocked_at" DATETIME,
    "reason" TEXT NOT NULL,
    CONSTRAINT "reader_blocks_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reader_blocks_professor_id_fkey" FOREIGN KEY ("professor_id") REFERENCES "professors" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reader_blocks_created_by_librarian_id_fkey" FOREIGN KEY ("created_by_librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reader_blocks_ended_by_librarian_id_fkey" FOREIGN KEY ("ended_by_librarian_id") REFERENCES "librarians" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reader_blocks_one_reader_check" CHECK (("student_id" IS NOT NULL AND "professor_id" IS NULL) OR ("student_id" IS NULL AND "professor_id" IS NOT NULL)),
    CONSTRAINT "reader_blocks_source_check" CHECK ("source" IN ('OVERDUE', 'MANUAL'))
);

-- Preserve active legacy overdue blocks and their unlock history.
INSERT INTO "reader_blocks" ("id", "student_id", "source", "blocked_at", "reason")
SELECT 'legacy-student-' || "id", "id", 'OVERDUE', "blocked_at", 'Empréstimo(s) em atraso'
FROM "students" WHERE "blocked_at" IS NOT NULL;

INSERT INTO "reader_blocks" ("id", "professor_id", "source", "blocked_at", "reason")
SELECT 'legacy-professor-' || "id", "id", 'OVERDUE', "blocked_at", 'Empréstimo(s) em atraso'
FROM "professors" WHERE "blocked_at" IS NOT NULL;

INSERT INTO "reader_blocks" ("id", "student_id", "source", "blocked_at", "unblocked_at", "ended_by_librarian_id", "reason")
SELECT "id", "student_id", 'OVERDUE', "blocked_at", "unlocked_at", "librarian_id", 'Empréstimo(s) em atraso'
FROM "reader_unlock_logs" WHERE "student_id" IS NOT NULL;

INSERT INTO "reader_blocks" ("id", "professor_id", "source", "blocked_at", "unblocked_at", "ended_by_librarian_id", "reason")
SELECT "id", "professor_id", 'OVERDUE', "blocked_at", "unlocked_at", "librarian_id", 'Empréstimo(s) em atraso'
FROM "reader_unlock_logs" WHERE "professor_id" IS NOT NULL;

PRAGMA foreign_keys=off;
DROP TABLE "reader_unlock_logs";
PRAGMA foreign_keys=on;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_professors" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "person_id" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "registration_number" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "professors_person_id_fkey" FOREIGN KEY ("person_id") REFERENCES "people" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_professors" ("created_at", "department", "id", "is_active", "person_id", "registration_number", "updated_at") SELECT "created_at", "department", "id", CASE WHEN "blocked_at" IS NOT NULL THEN 1 ELSE "is_active" END, "person_id", "registration_number", "updated_at" FROM "professors";
DROP TABLE "professors";
ALTER TABLE "new_professors" RENAME TO "professors";
CREATE UNIQUE INDEX "professors_person_id_key" ON "professors"("person_id");
CREATE UNIQUE INDEX "professors_registration_number_key" ON "professors"("registration_number");
CREATE TABLE "new_students" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "person_id" TEXT NOT NULL,
    "registration_number" TEXT NOT NULL,
    "course" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "students_person_id_fkey" FOREIGN KEY ("person_id") REFERENCES "people" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_students" ("course", "created_at", "id", "is_active", "person_id", "registration_number", "updated_at") SELECT "course", "created_at", "id", CASE WHEN "blocked_at" IS NOT NULL THEN 1 ELSE "is_active" END, "person_id", "registration_number", "updated_at" FROM "students";
DROP TABLE "students";
ALTER TABLE "new_students" RENAME TO "students";
CREATE UNIQUE INDEX "students_person_id_key" ON "students"("person_id");
CREATE UNIQUE INDEX "students_registration_number_key" ON "students"("registration_number");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "reader_blocks_student_id_blocked_at_idx" ON "reader_blocks"("student_id", "blocked_at");

-- CreateIndex
CREATE INDEX "reader_blocks_professor_id_blocked_at_idx" ON "reader_blocks"("professor_id", "blocked_at");

-- CreateIndex
CREATE INDEX "reader_blocks_created_by_librarian_id_blocked_at_idx" ON "reader_blocks"("created_by_librarian_id", "blocked_at");

-- CreateIndex
CREATE INDEX "reader_blocks_ended_by_librarian_id_unblocked_at_idx" ON "reader_blocks"("ended_by_librarian_id", "unblocked_at");
CREATE UNIQUE INDEX "reader_blocks_one_active_student" ON "reader_blocks"("student_id") WHERE "student_id" IS NOT NULL AND "unblocked_at" IS NULL;
CREATE UNIQUE INDEX "reader_blocks_one_active_professor" ON "reader_blocks"("professor_id") WHERE "professor_id" IS NOT NULL AND "unblocked_at" IS NULL;
