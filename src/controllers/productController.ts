import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      where: { isActive: true },
      include: { brand: true },
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const product = await prisma.product.findUnique({
      where: { id },
      include: { brand: true },
    });
    if (!product) return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { kode, nama, brandId, nilaiHarga, nilaiJenisKulit, nilaiMasalahKulit, nilaiKandungan, nilaiBpom } = req.body;
    if (!kode || !nama || !brandId) {
      return res.status(400).json({ message: "kode, nama, brandId wajib diisi" });
    }
    const product = await prisma.product.create({
      data: { kode, nama, brandId: Number(brandId), nilaiHarga, nilaiJenisKulit, nilaiMasalahKulit, nilaiKandungan, nilaiBpom },
      include: { brand: true },
    });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { nama, nilaiHarga, nilaiJenisKulit, nilaiMasalahKulit, nilaiKandungan, nilaiBpom } = req.body;
    const product = await prisma.product.update({
      where: { id },
      data: { nama, nilaiHarga, nilaiJenisKulit, nilaiMasalahKulit, nilaiKandungan, nilaiBpom },
      include: { brand: true },
    });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
    res.json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};