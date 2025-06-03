/*
  Warnings:

  - The primary key for the `operadoras` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `interlocultor` on the `operadoras` table. All the data in the column will be lost.
  - Added the required column `interlocutor` to the `operadoras` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "catastro" DROP CONSTRAINT "operadora_catastro";

-- AlterTable
ALTER TABLE "operadoras" DROP CONSTRAINT "operadoras_pkey",
DROP COLUMN "interlocultor",
ADD COLUMN     "interlocutor" BIGINT NOT NULL,
ADD CONSTRAINT "operadoras_pkey" PRIMARY KEY ("interlocutor");

-- AddForeignKey
ALTER TABLE "catastro" ADD CONSTRAINT "operadora_catastro" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;
