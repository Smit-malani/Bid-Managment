/*
  Warnings:

  - Added the required column `deletedBy` to the `Invoice` table without a default value. This is not possible if the table is not empty.
  - Added the required column `isdeleted` to the `Invoice` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `invoice` ADD COLUMN `deletedBy` INTEGER NOT NULL,
    ADD COLUMN `isdeleted` BOOLEAN NOT NULL;

-- AddForeignKey
ALTER TABLE `Invoice` ADD CONSTRAINT `Invoice_deletedBy_fkey` FOREIGN KEY (`deletedBy`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
