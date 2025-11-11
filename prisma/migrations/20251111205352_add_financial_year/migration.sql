/*
  Warnings:

  - Added the required column `financialYear` to the `Transaction` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Transaction` ADD COLUMN `financialYear` INTEGER NOT NULL;

-- CreateIndex
CREATE INDEX `Transaction_financialYear_idx` ON `Transaction`(`financialYear`);
