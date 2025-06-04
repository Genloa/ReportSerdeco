/*
  Warnings:

  - The primary key for the `deudaTotal` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `deudaTotal` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "deudaTotal" DROP CONSTRAINT "deudaTotal_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "deudaTotal_pkey" PRIMARY KEY ("cuentaContrato");

-- AddForeignKey
ALTER TABLE "deudaTotal" ADD CONSTRAINT "operadora_deudaTotal" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;
