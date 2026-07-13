import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const calculate = async (req: Request, res: Response) => {
  try {
    const {
      inputHarga,
      inputJenisKulit,
      inputMasalahKulit,
      inputKandungan,
      inputBpom,
    } = req.body;

    if (!inputHarga || !inputJenisKulit || !inputMasalahKulit || !inputKandungan || !inputBpom) {
      return res.status(400).json({ message: "Semua input kriteria wajib diisi (1-5)" });
    }

    // Ambil semua produk aktif
    const products = await prisma.product.findMany({
      where: { isActive: true },
      include: { brand: true },
    });

    // === BOBOT dari database ===
    const bobotDb = await prisma.bobot.findFirst();
    const bobotHarga        = bobotDb?.bobotHarga        ?? 0.20;
    const bobotJenisKulit   = bobotDb?.bobotJenisKulit   ?? 0.25;
    const bobotMasalahKulit = bobotDb?.bobotMasalahKulit ?? 0.25;
    const bobotKandungan    = bobotDb?.bobotKandungan    ?? 0.20;
    const bobotBpom         = bobotDb?.bobotBpom         ?? 0.10;

    // === LANGKAH 1: Buat matriks keputusan berdasarkan input user ===
    // Nilai kecocokan produk = nilai produk jika sesuai input user, 
    // dikurangi jika tidak sesuai
    const matrix = products.map((p) => {
      // Kecocokan jenis kulit: semakin dekat nilaiProduk dengan inputUser, semakin cocok
      const skorJenisKulit   = 5 - Math.abs(p.nilaiJenisKulit   - inputJenisKulit);
      const skorMasalahKulit = 5 - Math.abs(p.nilaiMasalahKulit - inputMasalahKulit);
      const skorKandungan    = 5 - Math.abs(p.nilaiKandungan    - inputKandungan);
      const skorBpom         = 5 - Math.abs(p.nilaiBpom         - inputBpom);
      // Harga (Cost): semakin murah (nilaiHarga tinggi) dan user minta murah (inputHarga tinggi) = cocok
      const skorHarga        = 5 - Math.abs(p.nilaiHarga        - inputHarga);

      return {
        ...p,
        skorHarga,
        skorJenisKulit,
        skorMasalahKulit,
        skorKandungan,
        skorBpom,
      };
    });

    // === LANGKAH 2: Normalisasi SAW ===
    // Benefit: nilai/max, Cost tidak berlaku karena sudah dikonversi ke benefit
    const maxHarga        = Math.max(...matrix.map((p) => p.skorHarga));
    const maxJenisKulit   = Math.max(...matrix.map((p) => p.skorJenisKulit));
    const maxMasalahKulit = Math.max(...matrix.map((p) => p.skorMasalahKulit));
    const maxKandungan    = Math.max(...matrix.map((p) => p.skorKandungan));
    const maxBpom         = Math.max(...matrix.map((p) => p.skorBpom));

    const results = matrix.map((p) => {
      const rHarga        = maxHarga        > 0 ? p.skorHarga        / maxHarga        : 0;
      const rJenisKulit   = maxJenisKulit   > 0 ? p.skorJenisKulit   / maxJenisKulit   : 0;
      const rMasalahKulit = maxMasalahKulit > 0 ? p.skorMasalahKulit / maxMasalahKulit : 0;
      const rKandungan    = maxKandungan    > 0 ? p.skorKandungan    / maxKandungan    : 0;
      const rBpom         = maxBpom         > 0 ? p.skorBpom         / maxBpom         : 0;

      // Nilai preferensi SAW = jumlah (bobot * normalisasi)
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