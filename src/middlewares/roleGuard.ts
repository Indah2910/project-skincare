import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const requireRole = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user?.id;
      if (!userId) {
        return res.status(401).json({ message: "Token tidak ditemukan" });
      }
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (!user || !roles.includes(user.role)) {
        return res.status(403).json({ message: "Akses ditolak" });
      }
      next();
    } catch {
      res.status(500).json({ message: "Internal Server Error" });
    }
  };
};