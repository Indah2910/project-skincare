import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

router.get("/", async (req, res) => {
  try {
    const kriteria = await prisma.kriteria.findMany({
      include: { subKriterias: true },
    });
    res.json(kriteria);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;