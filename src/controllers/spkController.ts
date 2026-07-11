import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const calculate = async (req: Request, res: Response) => {
  try {
    const { inputHarga, inputJenisKulit, inputMasalahKulit, inputKandungan, inputBpom } = req.body;

    if (!inputHarga || !inputJenisKulit || !inputMasalahKulit || !inputKandungan || !inputBpom) {
      return res.status(400).json({ message: "Semua input kriteria wajib diisi (1-5)" });
    }

    // Ambil semua produk aktif
    const products = await prisma.product.findMany({
      where: { isActive: true },
      include: { brand: true },
    });

    // === BOBOT: Input user 1-5 dikonversi ke bobot proporsional ===
    const totalInput = inputHarga + inputJenisKulit + inputMasalahKulit + inputKandungan + inputBpom;
    const bobotHarga        = inputHarga        / totalInput;
    const bobotJenisKulit   = inputJenisKulit   / totalInput;
    const bobotMasalahKulit = inputMasalahKulit / totalInput;
    const bobotKandungan    = inputKandungan    / totalInput;
    const bobotBpom         = inputBpom         / totalInput;

    // === LANGKAH 1: Cari max/min tiap kriteria ===
    const minHarga        = Math.min(...products.map((p) => p.nilaiHarga));
    const maxJenisKulit   = Math.max(...products.map((p) => p.nilaiJenisKulit));
    const maxMasalahKulit = Math.max(...products.map((p) => p.nilaiMasalahKulit));
    const maxKandungan    = Math.max(...products.map((p) => p.nilaiKandungan));
    const maxBpom         = Math.max(...products.map((p) => p.nilaiBpom));

    // === LANGKAH 2: Normalisasi + Hitung SAW ===
    const results = products.map((p) => {
      const rHarga        = minHarga / p.nilaiHarga;                          // Cost
      const rJenisKulit   = p.nilaiJenisKulit   / maxJenisKulit;             // Benefit
      const rMasalahKulit = p.nilaiMasalahKulit / maxMasalahKulit;           // Benefit
      const rKandungan    = p.nilaiKandungan    / maxKandungan;              // Benefit
      const rBpom         = p.nilaiBpom         / maxBpom;                   // Benefit

      const score =
        bobotHarga        * rHarga +
        bobotJenisKulit   * rJenisKulit +
        bobotMasalahKulit * rMasalahKulit +
        bobotKandungan    * rKandungan +
        bobotBpom         * rBpom;

      return {
        id:    p.id,
        kode:  p.kode,
        nama:  p.nama,
        brand: p.brand.nama,
        score: parseFloat(score.toFixed(4)),
        detail: {
          nilaiHarga:        p.nilaiHarga,
          nilaiJenisKulit:   p.nilaiJenisKulit,
          nilaiMasalahKulit: p.nilaiMasalahKulit,
          nilaiKandungan:    p.nilaiKandungan,
          nilaiBpom:         p.nilaiBpom,
          rHarga:            parseFloat(rHarga.toFixed(4)),
          rJenisKulit:       parseFloat(rJenisKulit.toFixed(4)),
          rMasalahKulit:     parseFloat(rMasalahKulit.toFixed(4)),
          rKandungan:        parseFloat(rKandungan.toFixed(4)),
          rBpom:             parseFloat(rBpom.toFixed(4)),
        },
      };
    });

    // === LANGKAH 3: Sort & Ranking ===
    results.sort((a, b) => b.score - a.score);
    const ranked = results.map((r, i) => ({ ...r, ranking: i + 1 }));

    // === LANGKAH 4: Simpan ke History ===
    const userId = (req as any).user?.id;
    if (userId) {
      try {
        await prisma.history.create({
          data: {
            userId,
            inputHarga,
            inputJenisKulit,
            inputMasalahKulit,
            inputKandungan,
            inputBpom,
            hasilJson: ranked.slice(0, 10),
          },
        });
      } catch (historyError) {
        console.error("Error simpan history:", historyError);
      }
    }

    res.json({
      message: "Perhitungan SAW berhasil",
      topRekomendasi: ranked.slice(0, 10),
      semua: ranked,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};