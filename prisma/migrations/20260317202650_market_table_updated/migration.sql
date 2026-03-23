/*
  Warnings:

  - You are about to drop the column `createdBy` on the `market` table. All the data in the column will be lost.
  - You are about to drop the column `lastUpdate` on the `market` table. All the data in the column will be lost.
  - You are about to drop the column `updatedBy` on the `market` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `market` DROP COLUMN `createdBy`,
    DROP COLUMN `lastUpdate`,
    DROP COLUMN `updatedBy`;
