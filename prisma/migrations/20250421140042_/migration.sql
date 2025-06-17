/*
  Warnings:

  - You are about to drop the column `Contrato` on the `catastro` table. All the data in the column will be lost.
  - You are about to drop the column `telfono1` on the `catastro` table. All the data in the column will be lost.
  - You are about to drop the column `telfono2` on the `catastro` table. All the data in the column will be lost.
  - Added the required column `contrato` to the `catastro` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "catastro" DROP COLUMN "Contrato",
DROP COLUMN "telfono1",
DROP COLUMN "telfono2",
ADD COLUMN     "contrato" BIGINT NOT NULL,
ADD COLUMN     "telefono1" TEXT,
ADD COLUMN     "telefono2" TEXT;
