import { NextResponse } from "next/server";
import { ambilSemuaPelanggan, simpanPelanggan } from "@/lib/store";
import { cariTarif, hitungTagihan, validasiInputPelanggan } from "@/lib/tarif";

// GET /api/pelanggan -> INPUT: tidak ada. OUTPUT: array daftar pelanggan.
export async function GET() {
  const daftarPelanggan = await ambilSemuaPelanggan();
  return NextResponse.json({ data: daftarPelanggan });
}

// POST /api/pelanggan -> INPUT: nama, idGolongan, pemakaianKwh.
// OUTPUT: data pelanggan baru beserta hasil perhitungan tagihan.
export async function POST(request) {
  const body = await request.json();
  const { nama, idGolongan, pemakaianKwh, bulan, tahun } = body;

  // PROSEDUR validasi dipanggil di sini
  const pesanError = validasiInputPelanggan(nama, idGolongan, pemakaianKwh);
  if (pesanError.length > 0) {
    return NextResponse.json({ error: pesanError }, { status: 400 });
  }

  // FUNGSI pencarian tarif (di dalamnya ada PERULANGAN pada ARRAY)
  const tarif = cariTarif(idGolongan);
  if (!tarif) {
    return NextResponse.json(
      { error: ["Golongan tarif tidak ditemukan."] },
      { status: 400 }
    );
  }

  // FUNGSI perhitungan tagihan
  const totalTagihan = hitungTagihan(Number(pemakaianKwh), tarif.tarifPerKwh);

  const daftarBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const bulanDefault = daftarBulan[new Date().getMonth()];
  const tahunDefault = new Date().getFullYear();

  const pelangganBaru = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    nama: nama.trim(),
    golongan: tarif.golongan,
    daya: tarif.daya,
    pemakaianKwh: Number(pemakaianKwh),
    tarifPerKwh: tarif.tarifPerKwh,
    totalTagihan,
    bulan: bulan || bulanDefault,
    tahun: tahun ? Number(tahun) : tahunDefault,
    tanggal: new Date().toISOString(),
  };

  await simpanPelanggan(pelangganBaru);

  return NextResponse.json({ data: pelangganBaru }, { status: 201 });
}
