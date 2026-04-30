-- CreateEnum
CREATE TYPE "proofType" AS ENUM ('AADHARCARD', 'PANCARD');

-- CreateEnum
CREATE TYPE "paymentType" AS ENUM ('CASH', 'NEFT', 'BANKTRANSFER');

-- CreateTable
CREATE TABLE "Students" (
    "roll_no" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "gender" TEXT NOT NULL,
    "dob" TEXT NOT NULL,
    "blood_group" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Students_proof" (
    "students_proof_id" TEXT NOT NULL,
    "proof_type" "proofType" NOT NULL,
    "proof_link" TEXT NOT NULL,
    "roll_no" TEXT NOT NULL,

    CONSTRAINT "Students_proof_pkey" PRIMARY KEY ("students_proof_id")
);

-- CreateTable
CREATE TABLE "Students_Fees" (
    "Students_Fees_id" TEXT NOT NULL,
    "payment_id" TEXT NOT NULL,
    "payment_mode" "paymentType" NOT NULL,
    "payment_amount" TEXT NOT NULL,
    "roll_no" TEXT NOT NULL,

    CONSTRAINT "Students_Fees_pkey" PRIMARY KEY ("Students_Fees_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Students_roll_no_key" ON "Students"("roll_no");

-- CreateIndex
CREATE UNIQUE INDEX "Students_proof_roll_no_key" ON "Students_proof"("roll_no");

-- AddForeignKey
ALTER TABLE "Students_proof" ADD CONSTRAINT "Students_proof_roll_no_fkey" FOREIGN KEY ("roll_no") REFERENCES "Students"("roll_no") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Students_Fees" ADD CONSTRAINT "Students_Fees_roll_no_fkey" FOREIGN KEY ("roll_no") REFERENCES "Students"("roll_no") ON DELETE RESTRICT ON UPDATE CASCADE;
