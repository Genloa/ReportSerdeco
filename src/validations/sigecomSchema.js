import { z } from "zod";

export const sigecomSchema = z
  .object({
    nombres: z.string().optional().nullable(),
    cuentaContrato: z.string().optional().nullable(),
    cedula: z.string().optional().nullable(),
    estado: z.number().optional().nullable(),
    municipio: z.number().optional().nullable(),
    parroquia: z.number().optional().nullable(),
  })
  .refine(
    (data) =>
      !!data.nombres ||
      !!data.cuentaContrato ||
      !!data.tipoCedula ||
      !!data.cedula,
    {
      message:
        "Debes llenar al menos uno de los campos principales para generar el reporte.",
      path: ["estado"], // Puedes cambiar el path según el campo que prefieras mostrar el error
    }
  );
