/*
  Warnings:

  - You are about to drop the column `dueDate` on the `bid` table. All the data in the column will be lost.
  - You are about to drop the column `nextAction` on the `bid` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `bid` DROP COLUMN `dueDate`,
    DROP COLUMN `nextAction`;
