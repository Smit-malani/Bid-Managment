-- DropForeignKey
ALTER TABLE `bid` DROP FOREIGN KEY `Bid_invoiceId_fkey`;

-- DropIndex
DROP INDEX `Bid_invoiceId_fkey` ON `bid`;

-- AlterTable
ALTER TABLE `bid` MODIFY `invoiceId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Bid` ADD CONSTRAINT `Bid_invoiceId_fkey` FOREIGN KEY (`invoiceId`) REFERENCES `Invoice`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
