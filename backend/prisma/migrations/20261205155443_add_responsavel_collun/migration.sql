/*
  Warnings:

  - Added the required column `responsavel` to the `Transitions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Transitions" ADD COLUMN     "responsavel" TEXT NOT NULL;
