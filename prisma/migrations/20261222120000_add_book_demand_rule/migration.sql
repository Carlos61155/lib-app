CREATE TABLE "book_demand_rules" (
    "id" INTEGER NOT NULL PRIMARY KEY DEFAULT 1,
    "max_copies" INTEGER NOT NULL,
    "min_pressure" REAL NOT NULL,
    "updated_at" DATETIME NOT NULL
);
