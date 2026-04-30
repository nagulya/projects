-- CreateTable
CREATE TABLE "Students" (
    "roll_no" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "grade" TEXT NOT NULL,
    "bloodgroup" TEXT NOT NULL,
    "rank" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Students_roll_no_key" ON "Students"("roll_no");
