import { z } from "zod";

export const sigecomSchema = z
  .object({
    nombres: z.string().optional(),
    cuentaContrato: z.string().optional(),
    documento: z.string().optional(),
    estadoCC: z.string().optional().nullable(),
    municipioCC: z.string().optional().nullable(),
    parroquiaCC: z.string().optional().nullable(),
  })
  .refine(
    (data) =>
      !!data.nombres ||
      !!data.cuentaContrato ||
      !!data.documento ||
      !!data.estadoCC ||
      !!data.municipioCC ||
      !!data.parroquiaCC,
    {
      message: "Debes llenar al menos un campo para generar el reporte.",
      path: ["estadoCC"],
    }
  );
