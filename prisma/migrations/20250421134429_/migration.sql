-- CreateTable
CREATE TABLE "deudaTotal" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "interlocutorUser" BIGINT NOT NULL,
    "cuentaContrato" BIGINT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "cnae" BIGINT NOT NULL,
    "nombre" TEXT NOT NULL,
    "aforo" DECIMAL(10,2) NOT NULL,
    "total" DECIMAL(10,2) NOT NULL,
    "parroquia" TEXT,
    "direccion" TEXT,
    "cantidadFacturas" INTEGER,
    "cedula" TEXT,
    "telfonos" TEXT,
    "retail" TEXT,
    "centro" TEXT,
    "fechaBaja" TEXT,

    CONSTRAINT "deudaTotal_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "catastro" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "tarifa" TEXT,
    "cuentaContrato" BIGINT NOT NULL,
    "Contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "monto" DECIMAL(18,2) NOT NULL,
    "cnae" BIGINT,
    "instalacion" TEXT,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "cicnor" TEXT NOT NULL,
    "cedula" TEXT,
    "telfono1" TEXT,
    "telfono2" TEXT,
    "fechalta" TEXT NOT NULL,
    "fechbaja" TEXT NOT NULL,

    CONSTRAINT "catastro_pkey" PRIMARY KEY ("id")
);
