import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// POST /ratings — user login kirim/update rating untuk 1 produk
export const upsertRating = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const { productId, kualitas, popularitas, desain, review } = req.body;

    if (!productId || !kualitas || !popularitas || !desain) {
      return res.status(400).json({ message: "productId, kualitas, popularitas, desain wajib diisi" });
    }
    for (const v of [kualitas, popularitas, desain]) {
      if (v < 1 || v > 5) {
        return res.status(400).json({ message: "Nilai rating harus 1-5" });
      }
    }

    const product = await prisma.product.findUnique({ where: { id: Number(productId) } });
    if (!product) {
      return res.status(404).json({ message: "Produk tidak ditemukan" });
    }

    const rating = await prisma.rating.upsert({
      where: { userId_productId: { userId, productId: Number(productId) } },
      update: { kualitas, popularitas, desain, review },
      create: { userId, productId: Number(productId), kualitas, popularitas, desain, review },
      include: { user: { select: { id: true, username: true } } },
    });

    res.status(201).json(rating);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// GET /ratings/product/:productId — publik, dipakai di Katalog
export const getRatingsByProduct = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const ratings = await prisma.rating.findMany({
      where: { productId: Number(productId) },
      include: { user: { select: { id: true, username: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// GET /ratings — khusus super_admin, semua rating untuk dashboard
export const getAllRatings = async (_req: Request, res: Response) => {
  try {
    const ratings = await prisma.rating.findMany({
      include: {
        user: { select: { id: true, username: true, email: true } },
        product: { select: { id: true, nama: true, kode: true } },
      },
      orderBy: { createdAt: "desc" },
    });
    res.json(ratings);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// DELETE /ratings/:id — khusus super_admin, moderasi
export const deleteRating = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await prisma.rating.delete({ where: { id: Number(id) } });
    res.json({ message: "Rating dihapus" });
  } catch {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// GET /ratings/testimonials — publik, dipakai di Beranda
// Ambil rating yang punya komentar teks, terbaru, dan skornya bagus (rata-rata >= 4)
export const getTestimonials = async (req: Request, res: Response) => {
  try {
    const ratings = await prisma.rating.findMany({
      where: { review: { not: null } },
      include: {
        user: { select: { username: true } },
        product: { select: { nama: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 12,
    });

    const withAverage = ratings
      .map((r) => ({
        id: r.id,
        userName: r.user.username,
        productName: r.product.nama,
        review: r.review,
        average: (r.kualitas + r.popularitas + r.desain) / 3,
        createdAt: r.createdAt,
      }))
      .filter((r) => r.average >= 4)
      .slice(0, 6);

    res.json(withAverage);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};