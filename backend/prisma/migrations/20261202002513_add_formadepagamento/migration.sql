/*
  Warnings:

  - Added the required column `formaDePagamento` to the `Transitions` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Transitions" ADD COLUMN     "formaDePagamento" TEXT NOT NULL;
