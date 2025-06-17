import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.post("/getRecgTotalesOperadoras", async (req, res) => {
  try {
    const filtros = req.body;
    console.log("Filtros recibidos:", filtros);
    const filtrosLimpios = Object.fromEntries(
      Object.entries(filtros).filter(
        ([, v]) => v !== null && v !== undefined && v !== ""
      )
    );
    const interlocutoresRecg = await prisma.recg.findMany({
      select: { interlocutor: true },
      distinct: ["interlocutor"],
    });

    const interlocutorIds = interlocutoresRecg.map((i) => i.interlocutor);

    let operadorasWhere = { interlocutor: { in: interlocutorIds } };

    if (
      filtrosLimpios.estatusComer === true ||
      filtrosLimpios.estatusTec === true ||
      filtrosLimpios.estatusRecau === true
    ) {
      operadorasWhere.operadoras_recg = {};
      if (filtrosLimpios.estatusComer === true)
        operadorasWhere.operadoras_recg.estatusComer = true;
      if (filtrosLimpios.estatusTec === true)
        operadorasWhere.operadoras_recg.estatusTec = true;
      if (filtrosLimpios.estatusRecau === true)
        operadorasWhere.operadoras_recg.estatusRecau = true;
    }

    const registros = await prisma.recg.findMany({
      where: operadorasWhere,
      include: {
        operadoras_recg: true,
      },
    });
    console.log("registros", registros);

    const resultado = {};

    for (const rec of registros) {
      const nombre = rec.operadoras_recg.nombre;
      const servicio = rec.operadoras_recg.servicio?.trim();
      const producto = rec.producto;

      if (!resultado[nombre]) {
        resultado[nombre] = {
          nombre,
          CANTIDAD_FAGE: 0,
          FAGE_ASEO: 0,
          FAGE_RELL: 0,
          CANTIDAD_FACO: 0,
          FACO_ASEO: 0,
          FACO_RELL: 0,
          TOTAL: 0,
        };
      }

      const montoTotal =
        Number(rec.monto || 0) +
        Number(rec.iva || 0) +
        Number(rec.montoPlus || 0) +
        Number(rec.ivaPlus || 0);

      if (producto === "FACTURAS GENERADAS") {
        resultado[nombre].CANTIDAD_FAGE += rec.cantidad || 0;
        if (servicio === "Aseo") resultado[nombre].FAGE_ASEO += montoTotal;
        if (servicio === "Relleno") resultado[nombre].FAGE_RELL += montoTotal;
      }

      if (producto === "FACTURAS COBRADAS") {
        resultado[nombre].CANTIDAD_FACO += rec.cantidad || 0;
        if (servicio === "Aseo") resultado[nombre].FACO_ASEO += montoTotal;
        if (servicio === "Relleno") resultado[nombre].FACO_RELL += montoTotal;
      }

      resultado[nombre].TOTAL += montoTotal;
    }
    const resumen = Object.values(resultado);

    console.log("Resultado:", resumen);

    const recgSerializado = JSON.parse(
      JSON.stringify(resumen, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    res.status(200).json(recgSerializado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
