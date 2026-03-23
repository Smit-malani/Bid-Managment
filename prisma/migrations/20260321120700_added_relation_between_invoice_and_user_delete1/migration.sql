-- DropForeignKey
ALTER TABLE `invoice` DROP FOREIGN KEY `Invoice_deletedBy_fkey`;

-- DropIndex
DROP INDEX `Invoice_deletedBy_fkey` ON `invoice`;

-- AlterTable
ALTER TABLE `invoice` MODIFY `deletedBy` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Invoice` ADD CONSTRAINT `Invoice_deletedBy_fkey` FOREIGN KEY (`deletedBy`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
