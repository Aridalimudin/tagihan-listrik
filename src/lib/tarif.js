/**
 * =========================================================================
 * MODUL LOGIKA PERHITUNGAN TAGIHAN LISTRIK
 * -------------------------------------------------------------------------
 * File ini sengaja diberi komentar penanda konsep pemrograman dasar
 * (variabel, array, fungsi, prosedur, perulangan) agar mudah dijelaskan
 * saat presentasi tugas.
 * =========================================================================
 */

// ------------------------------------------------------------------
// ARRAY: daftar golongan tarif listrik PLN (acuan Triwulan II 2026)
// Setiap elemen array berupa objek yang menyimpan beberapa VARIABEL
// terkait satu golongan tarif.
// ------------------------------------------------------------------
export const DAFTAR_TARIF = [
  { id: "450", golongan: "450 VA (Subsidi)", daya: 450, tarifPerKwh: 415 },
  { id: "900S", golongan: "900 VA (Subsidi)", daya: 900, tarifPerKwh: 605 },
  { id: "900RTM", golongan: "900 VA (Non-Subsidi/RTM)", daya: 900, tarifPerKwh: 1352 },
  { id: "1300", golongan: "1.300 VA", daya: 1300, tarifPerKwh: 1444.7 },
  { id: "2200", golongan: "2.200 VA", daya: 2200, tarifPerKwh: 1444.7 },
  { id: "3500", golongan: "3.500 VA ke atas", daya: 3500, tarifPerKwh: 1699.53 },
];

// ------------------------------------------------------------------
// FUNGSI: mengembalikan nilai (return). Berikut adalah fungsi yang
// MELAKUKAN PERULANGAN (for...of) untuk mencari data tarif dari array
// berdasarkan id golongan yang dipilih pengguna.
// ------------------------------------------------------------------
export function cariTarif(idGolongan) {
  let hasil = null; // variabel penampung sementara

  // PERULANGAN: menelusuri setiap elemen array DAFTAR_TARIF satu per satu
  for (const item of DAFTAR_TARIF) {
    if (item.id === idGolongan) {
      hasil = item;
      break; // hentikan perulangan begitu data ditemukan
    }
  }

  return hasil;
}

// ------------------------------------------------------------------
// FUNGSI: rumus inti perhitungan tagihan listrik.
// Tagihan = pemakaian (kWh) x tarif per kWh
// ------------------------------------------------------------------
export function hitungTagihan(pemakaianKwh, tarifPerKwh) {
  const totalTagihan = pemakaianKwh * tarifPerKwh; // variabel lokal
  return totalTagihan;
}

// ------------------------------------------------------------------
// FUNGSI: menghitung total keseluruhan tagihan dari SEMUA pelanggan.
// Di dalamnya terdapat PERULANGAN (reduce) untuk menjumlahkan array.
// ------------------------------------------------------------------
export function hitungTotalSemuaTagihan(daftarPelanggan) {
  let total = 0; // variabel akumulator

  // PERULANGAN: menjumlahkan tagihan setiap pelanggan dalam array
  for (const pelanggan of daftarPelanggan) {
    total += pelanggan.totalTagihan;
  }

  return total;
}

// ------------------------------------------------------------------
// PROSEDUR: tidak mengembalikan nilai (no return), hanya melakukan
// aksi/efek samping berupa validasi data input dari form.
// Mengembalikan array kosong berarti "valid" (tidak ada pesan error).
// ------------------------------------------------------------------
export function validasiInputPelanggan(nama, idGolongan, pemakaianKwh) {
  const pesanError = []; // array untuk menampung pesan kesalahan

  if (!nama || nama.trim().length < 3) {
    pesanError.push("Nama pelanggan minimal 3 karakter.");
  }
  if (!idGolongan) {
    pesanError.push("Golongan daya listrik wajib dipilih.");
  }
  if (!pemakaianKwh || Number(pemakaianKwh) <= 0) {
    pesanError.push("Pemakaian listrik (kWh) harus lebih dari 0.");
  }

  return pesanError;
}

// ------------------------------------------------------------------
// FUNGSI: memformat angka menjadi format mata uang Rupiah.
// ------------------------------------------------------------------
export function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(angka);
}
