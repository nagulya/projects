-- CreateTable
CREATE TABLE "User" (
    "user_Id" TEXT NOT NULL,
    "email_Id" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "phone_Number" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("user_Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_Id_key" ON "User"("email_Id");
