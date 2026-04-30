/*
  Warnings:

  - The primary key for the `Users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `email_Id` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `phone_Number` on the `Users` table. All the data in the column will be lost.
  - You are about to drop the column `user_Id` on the `Users` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email_id]` on the table `Users` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email_id` to the `Users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `phone_number` to the `Users` table without a default value. This is not possible if the table is not empty.
  - The required column `user_id` was added to the `Users` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- DropIndex
DROP INDEX "Users_email_Id_key";

-- AlterTable
ALTER TABLE "Users" DROP CONSTRAINT "Users_pkey",
DROP COLUMN "email_Id",
DROP COLUMN "phone_Number",
DROP COLUMN "user_Id",
ADD COLUMN     "email_id" TEXT NOT NULL,
ADD COLUMN     "phone_number" TEXT NOT NULL,
ADD COLUMN     "role" TEXT NOT NULL DEFAULT 'USERS',
ADD COLUMN     "user_id" TEXT NOT NULL,
ADD CONSTRAINT "Users_pkey" PRIMARY KEY ("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_id_key" ON "Users"("email_id");
