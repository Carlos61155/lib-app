-- Ensure each reader can have at most one active block, including databases
-- that applied an earlier version of 20261216192210_add_reader_block.
CREATE UNIQUE INDEX IF NOT EXISTS "reader_blocks_one_active_student"
ON "reader_blocks"("student_id")
WHERE "student_id" IS NOT NULL AND "unblocked_at" IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS "reader_blocks_one_active_professor"
ON "reader_blocks"("professor_id")
WHERE "professor_id" IS NOT NULL AND "unblocked_at" IS NULL;
