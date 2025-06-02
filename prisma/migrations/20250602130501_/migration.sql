-- CreateTable
CREATE TABLE "catastro" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "tarifa" TEXT,
    "cuentaContrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "monto" DECIMAL(18,2) NOT NULL,
    "cnae" BIGINT,
    "instalacion" TEXT,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "cicnor" TEXT NOT NULL,
    "cedula" TEXT,
    "fechalta" TEXT NOT NULL,
    "fechbaja" TEXT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "telefono1" TEXT,
    "telefono2" TEXT,

    CONSTRAINT "catastro_pkey" PRIMARY KEY ("id")
);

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
CREATE TABLE "sigecom" (
    "estadoUser" CHAR(120),
    "municipioUser" CHAR(120),
    "parroquiaUser" CHAR(120),
    "direccionUser" CHAR(300),
    "documento" CHAR(20),
    "nombres" CHAR(150),
    "telefono1" CHAR(120),
    "telefono2" CHAR(120),
    "correo" CHAR(120),
    "fechaCreacion" CHAR(120),
    "estadoCC" CHAR(120),
    "municipioCC" CHAR(120),
    "parroquiaCC" CHAR(120),
    "cuenta" CHAR(120),
    "tarifa" CHAR(120),
    "device" CHAR(120),
    "cuentasap" CHAR(120),
    "zona" CHAR(120),
    "tipoCalle" CHAR(120),
    "nombreCalle" CHAR(300),
    "urbanizacion" CHAR(300),
    "puntoSuministro" CHAR(300),
    "referencia" CHAR(300),
    "fechaCCuenta" CHAR(120),
    "estatusCC" CHAR(120),
    "id" SERIAL NOT NULL,

    CONSTRAINT "sigecom_pkey" PRIMARY KEY ("id")
);
