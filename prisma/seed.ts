import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Seed Kriteria
  const kriteriaData = [
    { kode: "C1", nama: "Harga Produk",              type: "Cost",    bobot: 0.20 },
    { kode: "C2", nama: "Kesesuaian Jenis Kulit",    type: "Benefit", bobot: 0.25 },
    { kode: "C3", nama: "Kesesuaian Masalah Kulit",  type: "Benefit", bobot: 0.25 },
    { kode: "C4", nama: "Kandungan Aktif",            type: "Benefit", bobot: 0.20 },
    { kode: "C5", nama: "Status BPOM",                type: "Benefit", bobot: 0.10 },
  ];

  const kriteriaC1 = await prisma.kriteria.create({ data: kriteriaData[0] });
  const kriteriaC2 = await prisma.kriteria.create({ data: kriteriaData[1] });
  const kriteriaC3 = await prisma.kriteria.create({ data: kriteriaData[2] });
  const kriteriaC4 = await prisma.kriteria.create({ data: kriteriaData[3] });
  const kriteriaC5 = await prisma.kriteria.create({ data: kriteriaData[4] });

  // 2. Seed Sub Kriteria
  await prisma.subKriteria.createMany({
    data: [
      // C1 - Harga
      { kriteriaId: kriteriaC1.id, label: "< Rp50.000",            nilai: 5 },
      { kriteriaId: kriteriaC1.id, label: "Rp50.000 - Rp100.000",  nilai: 4 },
      { kriteriaId: kriteriaC1.id, label: "Rp100.000 - Rp150.000", nilai: 3 },
      { kriteriaId: kriteriaC1.id, label: "Rp150.000 - Rp200.000", nilai: 2 },
      { kriteriaId: kriteriaC1.id, label: "> Rp200.000",           nilai: 1 },
      // C2 - Jenis Kulit
      { kriteriaId: kriteriaC2.id, label: "Sangat cocok",   nilai: 5 },
      { kriteriaId: kriteriaC2.id, label: "Cocok",           nilai: 4 },
      { kriteriaId: kriteriaC2.id, label: "Cukup cocok",    nilai: 3 },
      { kriteriaId: kriteriaC2.id, label: "Kurang cocok",   nilai: 2 },
      { kriteriaId: kriteriaC2.id, label: "Tidak cocok",    nilai: 1 },
      // C3 - Masalah Kulit
      { kriteriaId: kriteriaC3.id, label: "Sangat sesuai",  nilai: 5 },
      { kriteriaId: kriteriaC3.id, label: "Sesuai",          nilai: 4 },
      { kriteriaId: kriteriaC3.id, label: "Cukup sesuai",   nilai: 3 },
      { kriteriaId: kriteriaC3.id, label: "Kurang sesuai",  nilai: 2 },
      { kriteriaId: kriteriaC3.id, label: "Tidak sesuai",   nilai: 1 },
      // C4 - Kandungan
      { kriteriaId: kriteriaC4.id, label: "Memiliki banyak kandungan sesuai kebutuhan", nilai: 5 },
      { kriteriaId: kriteriaC4.id, label: "Memiliki kandungan utama sesuai kebutuhan",  nilai: 4 },
      { kriteriaId: kriteriaC4.id, label: "Memiliki kandungan pendukung",               nilai: 3 },
      { kriteriaId: kriteriaC4.id, label: "Kurang sesuai",                              nilai: 2 },
      { kriteriaId: kriteriaC4.id, label: "Tidak sesuai",                               nilai: 1 },
      // C5 - BPOM
      { kriteriaId: kriteriaC5.id, label: "Terdaftar BPOM",       nilai: 5 },
      { kriteriaId: kriteriaC5.id, label: "Tidak Terdaftar BPOM", nilai: 1 },
    ],
  });

  // 3. Seed Brand
  const brands = await prisma.$transaction([
    prisma.brand.create({ data: { nama: "Somethinc" } }),
    prisma.brand.create({ data: { nama: "Skintific" } }),
    prisma.brand.create({ data: { nama: "Azarine" } }),
    prisma.brand.create({ data: { nama: "Wardah" } }),
    prisma.brand.create({ data: { nama: "Glad2Glow" } }),
    prisma.brand.create({ data: { nama: "The Originote" } }),
    prisma.brand.create({ data: { nama: "Avoskin" } }),
    prisma.brand.create({ data: { nama: "Whitelab" } }),
    prisma.brand.create({ data: { nama: "Emina" } }),
    prisma.brand.create({ data: { nama: "Hanasui" } }),
    prisma.brand.create({ data: { nama: "Erha" } }),
    prisma.brand.create({ data: { nama: "N'Pure" } }),
    prisma.brand.create({ data: { nama: "COSRX" } }),
    prisma.brand.create({ data: { nama: "Some By Mi" } }),
    prisma.brand.create({ data: { nama: "Cetaphil" } }),
    prisma.brand.create({ data: { nama: "Implora" } }),
    prisma.brand.create({ data: { nama: "Viva" } }),
    prisma.brand.create({ data: { nama: "La Tulipe" } }),
    prisma.brand.create({ data: { nama: "Pond's" } }),
    prisma.brand.create({ data: { nama: "Acnes" } }),
    prisma.brand.create({ data: { nama: "Nivea" } }),
    prisma.brand.create({ data: { nama: "Nature Republic" } }),
    prisma.brand.create({ data: { nama: "Safi" } }),
  ]);

  const [Somethinc, Skintific, Azarine, Wardah, Glad2Glow,
         TheOriginote, Avoskin, Whitelab, Emina, Hanasui,
         Erha, NPure, COSRX, SomeByMi, Cetaphil,
         Implora, Viva, LaTulipe, Ponds, Acnes,
         Nivea, NatureRepublic, Safi] = brands;

  // 4. Seed Products (70 produk dari Excel)
  await prisma.product.createMany({
    data: [
      { kode:"A1",  brandId:Somethinc.id,    nama:"Somethinc Acne Treatment Gel",        nilaiHarga:4, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A2",  brandId:Somethinc.id,    nama:"Somethinc Low pH Cleanser",           nilaiHarga:3, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A3",  brandId:Somethinc.id,    nama:"Somethinc Ceramic Skin Saviour",      nilaiHarga:4, nilaiJenisKulit:4, nilaiMasalahKulit:3, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A4",  brandId:Somethinc.id,    nama:"Somethinc Niacinamide Serum",         nilaiHarga:4, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A5",  brandId:Somethinc.id,    nama:"Somethinc Bakuchiol Serum",           nilaiHarga:4, nilaiJenisKulit:3, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A6",  brandId:Skintific.id,    nama:"Skintific Ceramide Moisture Gel",     nilaiHarga:3, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A7",  brandId:Skintific.id,    nama:"Skintific Acne Serum",                nilaiHarga:3, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A8",  brandId:Skintific.id,    nama:"Skintific Niacinamide Serum",         nilaiHarga:3, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A9",  brandId:Skintific.id,    nama:"Skintific Sunscreen SPF50",           nilaiHarga:3, nilaiJenisKulit:4, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A10", brandId:Skintific.id,    nama:"Skintific Mugwort Clay Mask",         nilaiHarga:3, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A11", brandId:Azarine.id,      nama:"Azarine Acne Spot Serum",             nilaiHarga:4, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A12", brandId:Azarine.id,      nama:"Azarine Hydrasoothe Sunscreen",       nilaiHarga:4, nilaiJenisKulit:4, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A13", brandId:Azarine.id,      nama:"Azarine Ceraspray Serum",             nilaiHarga:4, nilaiJenisKulit:3, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A14", brandId:Azarine.id,      nama:"Azarine Brightening Serum",           nilaiHarga:4, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A15", brandId:Azarine.id,      nama:"Azarine Low pH Cleanser",             nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A16", brandId:Wardah.id,       nama:"Wardah Acnederm Serum",               nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A17", brandId:Wardah.id,       nama:"Wardah Acnederm Cleanser",            nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A18", brandId:Wardah.id,       nama:"Wardah Crystal Secret Serum",         nilaiHarga:4, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A19", brandId:Wardah.id,       nama:"Wardah Lightening Toner",             nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:4, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A20", brandId:Wardah.id,       nama:"Wardah UV Shield Sunscreen",          nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A21", brandId:Glad2Glow.id,    nama:"Glad2Glow Centella Serum",            nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A22", brandId:Glad2Glow.id,    nama:"Glad2Glow Mugwort Toner",             nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A23", brandId:Glad2Glow.id,    nama:"Glad2Glow Ceramide Moisturizer",      nilaiHarga:4, nilaiJenisKulit:3, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A24", brandId:Glad2Glow.id,    nama:"Glad2Glow Brightening Serum",         nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A25", brandId:Glad2Glow.id,    nama:"Glad2Glow Acne Gel",                  nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A26", brandId:TheOriginote.id, nama:"The Originote Niacinamide Serum",     nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A27", brandId:TheOriginote.id, nama:"The Originote Hyalucera Moisturizer", nilaiHarga:5, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A28", brandId:TheOriginote.id, nama:"The Originote Brightening Serum",     nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A29", brandId:TheOriginote.id, nama:"The Originote Acne Serum",            nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A30", brandId:Avoskin.id,      nama:"Avoskin Miraculous Refining Serum",   nilaiHarga:2, nilaiJenisKulit:4, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A31", brandId:Avoskin.id,      nama:"Avoskin Niacinamide Serum",           nilaiHarga:2, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A32", brandId:Avoskin.id,      nama:"Avoskin Retinol Serum",               nilaiHarga:2, nilaiJenisKulit:3, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A33", brandId:Avoskin.id,      nama:"Avoskin Essence Toner",               nilaiHarga:2, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A34", brandId:Whitelab.id,     nama:"Whitelab Acne Serum",                 nilaiHarga:4, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A35", brandId:Whitelab.id,     nama:"Whitelab Brightening Serum",          nilaiHarga:4, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A36", brandId:Whitelab.id,     nama:"Whitelab Ceramide Moisturizer",       nilaiHarga:4, nilaiJenisKulit:3, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A37", brandId:Emina.id,        nama:"Emina Acne Facial Wash",              nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A38", brandId:Emina.id,        nama:"Emina Bright Stuff Serum",            nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A39", brandId:Emina.id,        nama:"Emina Moisturizer",                   nilaiHarga:5, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A40", brandId:Hanasui.id,      nama:"Hanasui Brightening Serum",           nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A41", brandId:Hanasui.id,      nama:"Hanasui Sunscreen Serum",             nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A42", brandId:Erha.id,         nama:"Erha Acne Cleanser",                  nilaiHarga:3, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A43", brandId:Erha.id,         nama:"Erha Brightening Serum",              nilaiHarga:3, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A44", brandId:NPure.id,        nama:"N'Pure Centella Toner",               nilaiHarga:3, nilaiJenisKulit:4, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A45", brandId:NPure.id,        nama:"N'Pure Centella Serum",               nilaiHarga:3, nilaiJenisKulit:4, nilaiMasalahKulit:4, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A46", brandId:COSRX.id,        nama:"COSRX Snail Essence",                 nilaiHarga:2, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A47", brandId:COSRX.id,        nama:"COSRX Low pH Cleanser",               nilaiHarga:2, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A48", brandId:SomeByMi.id,     nama:"Some By Mi AHA BHA Serum",            nilaiHarga:2, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A49", brandId:Cetaphil.id,     nama:"Cetaphil Gentle Cleanser",            nilaiHarga:3, nilaiJenisKulit:4, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A50", brandId:Cetaphil.id,     nama:"Cetaphil Moisturizing Lotion",        nilaiHarga:3, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A51", brandId:Hanasui.id,      nama:"Hanasui Acne Series Facial Wash",     nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A52", brandId:Hanasui.id,      nama:"Hanasui Power Bright Serum",          nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A53", brandId:Hanasui.id,      nama:"Hanasui Acne Gel Moisturizer",        nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A54", brandId:Implora.id,      nama:"Implora Tea Tree Acne Serum",         nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A55", brandId:Implora.id,      nama:"Implora Luminous Brightening Serum",  nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A56", brandId:Viva.id,         nama:"Viva Acne Care Facial Wash",          nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A57", brandId:Viva.id,         nama:"Viva Bright Beauty Serum",            nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A58", brandId:Viva.id,         nama:"Viva Aloe Vera Moisturizing Gel",     nilaiHarga:5, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A59", brandId:LaTulipe.id,     nama:"La Tulipe Acne Care Serum",           nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A60", brandId:LaTulipe.id,     nama:"La Tulipe Lightening Serum",          nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A61", brandId:Ponds.id,        nama:"Pond's Acne Solution Facial Foam",    nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A62", brandId:Ponds.id,        nama:"Pond's Bright Beauty Serum",          nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A63", brandId:Ponds.id,        nama:"Pond's Hydrating Gel Moisturizer",    nilaiHarga:5, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A64", brandId:Acnes.id,        nama:"Acnes Acne Solution Serum",           nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A65", brandId:Acnes.id,        nama:"Acnes Oil Control Cleanser",          nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:4, nilaiKandungan:3, nilaiBpom:5 },
      { kode:"A66", brandId:Nivea.id,        nama:"Nivea Brightening Serum",             nilaiHarga:5, nilaiJenisKulit:4, nilaiMasalahKulit:5, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A67", brandId:Nivea.id,        nama:"Nivea Extra Bright Moisturizer",      nilaiHarga:5, nilaiJenisKulit:3, nilaiMasalahKulit:4, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A68", brandId:NatureRepublic.id, nama:"Nature Republic Aloe Vera Gel",     nilaiHarga:3, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:5, nilaiBpom:5 },
      { kode:"A69", brandId:Emina.id,        nama:"Emina Bright Stuff Moisturizer",      nilaiHarga:5, nilaiJenisKulit:3, nilaiMasalahKulit:3, nilaiKandungan:4, nilaiBpom:5 },
      { kode:"A70", brandId:Safi.id,         nama:"Safi Acne Solution Cleanser",         nilaiHarga:5, nilaiJenisKulit:5, nilaiMasalahKulit:5, nilaiKandungan:3, nilaiBpom:5 },
    ],
  });

  // 5. Seed Bobot
  await prisma.bobot.create({
    data: {
      bobotHarga: 0.20,
      bobotJenisKulit: 0.25,
      bobotMasalahKulit: 0.25,
      bobotKandungan: 0.20,
      bobotBpom: 0.10,
    },
  });

  // 6. Seed User default
  const bcrypt = await import("bcrypt");
  await prisma.user.createMany({
    data: [
      { username: "superadmin", email: "superadmin@gmail.com", password: await bcrypt.hash("12678", 10),    role: "super_admin" },
      { username: "admin",      email: "admin@gmail.com",      password: await bcrypt.hash("87654321", 10), role: "admin" },
      { username: "customer",   email: "customer@gmail.com",   password: await bcrypt.hash("34567890", 10), role: "customer" },
    ],
  });

  console.log("✅ Seed berhasil! Kriteria, SubKriteria, Brand, 70 Produk, Bobot, dan User sudah masuk.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });