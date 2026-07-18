/**
 * =========================================================================
 * MODUL PENYIMPANAN DATA PELANGGAN
 * -------------------------------------------------------------------------
 * Menyimpan ARRAY daftar pelanggan agar bisa dilihat oleh semua pengunjung
 * website (bukan hanya di browser sendiri).
 *
 * - Saat di-deploy ke Vercel dan Vercel KV sudah dihubungkan -> data
 *   disimpan permanen di Vercel KV (Upstash Redis).
 * - Saat dijalankan lokal (npm run dev) tanpa KV -> data disimpan
 *   sementara di memori server, supaya tetap bisa dicoba tanpa setup apa pun.
 * =========================================================================
 */

import { bacaDb, tulisDb } from "./db";

const KEY_DAFTAR_PELANGGAN = "daftar_pelanggan";

function kvSudahDikonfigurasi() {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

async function ambilKlienKv() {
  const { kv } = await import("@vercel/kv");
  return kv;
}

// ------------------------------------------------------------------
// FUNGSI: mengambil seluruh array pelanggan yang tersimpan.
// ------------------------------------------------------------------
export async function ambilSemuaPelanggan() {
  if (kvSudahDikonfigurasi()) {
    const kv = await ambilKlienKv();
    const data = await kv.get(KEY_DAFTAR_PELANGGAN);
    return data || [];
  }
  const db = bacaDb();
  return db.pelanggan || [];
}

// ------------------------------------------------------------------
// PROSEDUR: menambahkan satu data pelanggan baru ke dalam array.
// (Tidak mengembalikan nilai pemakaian, hanya melakukan aksi simpan.)
// ------------------------------------------------------------------
export async function simpanPelanggan(pelangganBaru) {
  const daftar = await ambilSemuaPelanggan();
  daftar.push(pelangganBaru); // menambah elemen baru ke array

  if (kvSudahDikonfigurasi()) {
    const kv = await ambilKlienKv();
    await kv.set(KEY_DAFTAR_PELANGGAN, daftar);
  } else {
    const db = bacaDb();
    db.pelanggan = daftar;
    tulisDb(db);
  }
}

// ------------------------------------------------------------------
// PROSEDUR: menghapus satu data pelanggan berdasarkan id.
// ------------------------------------------------------------------
export async function hapusPelanggan(id) {
  let daftar = await ambilSemuaPelanggan();
  daftar = daftar.filter((pelanggan) => pelanggan.id !== id);

  if (kvSudahDikonfigurasi()) {
    const kv = await ambilKlienKv();
    await kv.set(KEY_DAFTAR_PELANGGAN, daftar);
  } else {
    const db = bacaDb();
    db.pelanggan = daftar;
    tulisDb(db);
  }
}

