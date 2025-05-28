import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const router = Router();
const prisma = new PrismaClient();

router.post("/getSigecom", async (req, res) => {
  try {
    const filtros = req.body;
    const estados = await prisma.sigecom.findMany({
      where: filtros,
    });
    res.status(200).json(estados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
