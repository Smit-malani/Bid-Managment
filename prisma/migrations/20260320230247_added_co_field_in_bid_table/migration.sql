/*
  Warnings:

  - Added the required column `CO` to the `Bid` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `bid` ADD COLUMN `CO` VARCHAR(191) NOT NULL;
