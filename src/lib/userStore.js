/**
 * =========================================================================
 * MODUL PENYIMPANAN DATA USER (AKUN LOGIN)
 * -------------------------------------------------------------------------
 * Polanya sama seperti store.js (penyimpanan pelanggan): ARRAY akun
 * disimpan di Vercel KV saat production, dan di memori saat dev lokal.
 * =========================================================================
 */

import { bacaDb, tulisDb } from "./db";

const KEY_DAFTAR_USER = "daftar_user";

function kvSudahDikonfigurasi() {
  return Boolean(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

async function ambilKlienKv() {
  const { kv } = await import("@vercel/kv");
  return kv;
}

// FUNGSI: mengambil seluruh array user yang terdaftar.
export async function ambilSemuaUser() {
  if (kvSudahDikonfigurasi()) {
    const kv = await ambilKlienKv();
    const data = await kv.get(KEY_DAFTAR_USER);
    return data || [];
  }
  const db = bacaDb();
  return db.users || [];
}

// FUNGSI: mencari satu user berdasarkan username, memakai PERULANGAN.
export async function cariUserByUsername(username) {
  const daftarUser = await ambilSemuaUser();

  for (const user of daftarUser) {
    if (user.username.toLowerCase() === username.toLowerCase()) {
      return user;
    }
  }

  return null;
}

// PROSEDUR: menambahkan satu akun baru ke dalam array user.
export async function simpanUser(userBaru) {
  const daftarUser = await ambilSemuaUser();
  daftarUser.push(userBaru);

  if (kvSudahDikonfigurasi()) {
    const kv = await ambilKlienKv();
    await kv.set(KEY_DAFTAR_USER, daftarUser);
  } else {
    const db = bacaDb();
    db.users = daftarUser;
    tulisDb(db);
  }
}

