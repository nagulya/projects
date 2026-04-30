/*
  Warnings:

  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "Users" (
    "user_Id" TEXT NOT NULL,
    "email_Id" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "phone_Number" TEXT NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("user_Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_Id_key" ON "Users"("email_Id");
