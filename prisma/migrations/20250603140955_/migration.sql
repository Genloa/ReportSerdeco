/*
  Warnings:

  - The primary key for the `catastro` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `catastro` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "catastro" DROP CONSTRAINT "catastro_pkey",
DROP COLUMN "id",
ADD CONSTRAINT "catastro_pkey" PRIMARY KEY ("cuentaContrato");

-- CreateTable
CREATE TABLE "operadoras" (
    "interlocultor" BIGINT NOT NULL,
    "nombre" CHAR(120) NOT NULL,
    "estado" CHAR(120) NOT NULL,
    "municipio" CHAR(120) NOT NULL,
    "servicio" CHAR(120) NOT NULL,
    "estatus" CHAR(50),

    CONSTRAINT "operadoras_pkey" PRIMARY KEY ("interlocultor")
);

-- AddForeignKey
ALTER TABLE "catastro" ADD CONSTRAINT "operadora_catastro" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocultor") ON DELETE NO ACTION ON UPDATE NO ACTION;
