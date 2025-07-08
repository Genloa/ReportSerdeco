-- CreateTable
CREATE TABLE "operadoras" (
    "interlocutor" BIGINT NOT NULL,
    "nombre" CHAR(120) NOT NULL,
    "estado" CHAR(120) NOT NULL,
    "municipio" CHAR(120) NOT NULL,
    "servicio" CHAR(120) NOT NULL,
    "estatus" CHAR(50),
    "estatusTec" BOOLEAN DEFAULT false,
    "estatusComer" BOOLEAN DEFAULT false,
    "estatusRecau" BOOLEAN DEFAULT false,

    CONSTRAINT "operadoras_pkey" PRIMARY KEY ("interlocutor")
);

-- CreateTable
CREATE TABLE "catastro" (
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

    CONSTRAINT "catastro_pkey" PRIMARY KEY ("contrato")
);

-- CreateTable
CREATE TABLE "deudaTotal" (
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

    CONSTRAINT "deudaTotal_pkey" PRIMARY KEY ("contrato")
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

-- CreateTable
CREATE TABLE "recg" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "servicio" TEXT,
    "producto" TEXT,
    "cantidad" INTEGER,
    "numRegistro" INTEGER,
    "monto" DECIMAL(18,2) NOT NULL,
    "iva" DECIMAL(18,2) NOT NULL,
    "montoPlus" DECIMAL(18,2) NOT NULL,
    "ivaPlus" DECIMAL(18,2) NOT NULL,
    "retencionIva" DECIMAL(18,2) NOT NULL,
    "retencionIvaPlus" DECIMAL(18,2) NOT NULL,
    "pagoAnticipo" DECIMAL(18,2) NOT NULL,

    CONSTRAINT "recg_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coaa" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "interlocutorUser" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "cuentaContrato" BIGINT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "docConAnu" TEXT,
    "docConCobAnul" TEXT,
    "fechaContab" TEXT,
    "mesDocCont" TEXT,
    "anoDocCont" TEXT,
    "oppal" TEXT,
    "opparc" TEXT,
    "montoAnticipo" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "coaa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coar" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "interlocutorUser" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "cuentaContrato" BIGINT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "docContable" TEXT,
    "fechaContable" TEXT,
    "montoAnticipo" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "coar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "faca" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "interlocutorUser" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "cuentaContrato" BIGINT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "docConFact" TEXT,
    "docConCob" TEXT,
    "clDocFact" TEXT,
    "fechaConta" TEXT,
    "fechaInicio" TEXT,
    "fechaFin" TEXT,
    "nroControl" TEXT,
    "docImpresion" TEXT,
    "fechaImpresion" TEXT,
    "nombreUsuario" TEXT,
    "cedulaUsuario" TEXT,
    "cnae" BIGINT NOT NULL,
    "mesDocAnt" TEXT,
    "anoDocAnt" TEXT,
    "oppal" TEXT,
    "opparc" TEXT,
    "servicio" TEXT,
    "tarifa" TEXT,
    "monto" DECIMAL(10,2) NOT NULL,
    "montoIva" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "faca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "faco" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "interlocutorUser" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "cuentaContrato" BIGINT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "docContable" TEXT,
    "docFactura" TEXT,
    "nroControl" TEXT,
    "docImpresion" TEXT,
    "cnae" BIGINT NOT NULL,
    "claseDoc" TEXT,
    "fechaCobro" TEXT,
    "oppal" TEXT,
    "opparc" TEXT,
    "pagoParcial" TEXT,
    "mesFactura" TEXT,
    "anoFactura" TEXT,
    "fechaInicio" TEXT,
    "fechaFin" TEXT,
    "servicio" TEXT,
    "tarifa" TEXT,
    "monto" DECIMAL(10,2) NOT NULL,
    "montoIva" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "faco_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "facoa" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "interlocutorUser" BIGINT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "cuentaContrato" BIGINT NOT NULL,
    "contrato" BIGINT NOT NULL,
    "ptoSuministro" BIGINT NOT NULL,
    "docConAnu" TEXT,
    "docConCobAnul" TEXT,
    "nroControl" TEXT,
    "docConFact" TEXT,
    "docImpresion" TEXT,
    "fechaConta" TEXT,
    "mesDocAnul" TEXT,
    "anoDocAnul" TEXT,
    "opanu" TEXT,
    "opparsecun" TEXT,
    "servicio" TEXT,
    "montoPoducto" DECIMAL(10,2) NOT NULL,
    "montoIva" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "facoa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recaudacion" (
    "id" SERIAL NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "nombreOperadora" CHAR(120) NOT NULL,
    "servicio" TEXT,
    "total" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "recaudacion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "operadorasGrupos" (
    "id" SERIAL NOT NULL,
    "interlocutor" BIGINT NOT NULL,
    "servicio" CHAR(120) NOT NULL,
    "operadoraMun" CHAR(120) NOT NULL,
    "operadoraGrup" CHAR(120) NOT NULL,
    "tipo" CHAR(120) NOT NULL,

    CONSTRAINT "operadorasGrupos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "deduccionesAlianzas" (
    "id" SERIAL NOT NULL,
    "operadoraGrup" CHAR(120) NOT NULL,
    "operadoraMun" CHAR(120) NOT NULL,
    "descripcion" CHAR(120) NOT NULL,
    "porcentaje" DECIMAL(5,4) NOT NULL,

    CONSTRAINT "deduccionesAlianzas_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "catastro" ADD CONSTRAINT "operadora_catastro" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "deudaTotal" ADD CONSTRAINT "operadora_deudaTotal" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "recg" ADD CONSTRAINT "operadora_recg" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "coaa" ADD CONSTRAINT "operadora_coaa" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "coar" ADD CONSTRAINT "operadora_coar" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "faca" ADD CONSTRAINT "operadora_faca" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "faco" ADD CONSTRAINT "operadora_faco" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "facoa" ADD CONSTRAINT "operadora_facoA" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "recaudacion" ADD CONSTRAINT "operadora_recaudacion" FOREIGN KEY ("interlocutor") REFERENCES "operadoras"("interlocutor") ON DELETE NO ACTION ON UPDATE NO ACTION;
