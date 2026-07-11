import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Untuk user: lihat riwayat sendiri
export const getHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const histories = await prisma.history.findMany({
      where: { userId },
      orderBy: { createAt: "desc" },
    });
    res.json(histories);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Untuk admin: lihat semua riwayat
export const getAllHistory = async (req: Request, res: Response) => {
  try {
    const histories = await prisma.history.findMany({
      orderBy: { createAt: "desc" },
      include: { user: { select: { username: true, email: true } } },
    });
    res.json(histories);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};