import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const NAMA_COOKIE = "session";
const UMUR_SESI_DETIK = 60 * 60 * 24 * 7; // 7 hari

// Kunci rahasia untuk menandatangani sesi. Di production WAJIB diisi lewat
// environment variable AUTH_SECRET (lihat README). Nilai di bawah hanya
// cadangan agar tetap bisa dicoba saat pengembangan lokal.
const KUNCI_RAHASIA = new TextEncoder().encode(
  process.env.AUTH_SECRET || "kunci-rahasia-dev-tagihan-listrik-jangan-dipakai-di-production"
);

// ------------------------------------------------------------------
// FUNGSI: mengubah password polos menjadi hash (untuk disimpan di DB).
// ------------------------------------------------------------------
export async function hashPassword(passwordPolos) {
  const garam = await bcrypt.genSalt(10);
  return bcrypt.hash(passwordPolos, garam);
}

// ------------------------------------------------------------------
// FUNGSI: membandingkan password polos dengan hash yang tersimpan.
// Mengembalikan nilai boolean (true/false).
// ------------------------------------------------------------------
export async function cocokkanPassword(passwordPolos, passwordHash) {
  return bcrypt.compare(passwordPolos, passwordHash);
}

// ------------------------------------------------------------------
// FUNGSI: membuat token sesi (JWT) berisi identitas user yang login.
// ------------------------------------------------------------------
export async function buatTokenSesi(username) {
  return new SignJWT({ username })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${UMUR_SESI_DETIK}s`)
    .sign(KUNCI_RAHASIA);
}

// ------------------------------------------------------------------
// FUNGSI: memverifikasi token sesi. Mengembalikan data user jika valid,
// atau null jika tidak valid/kedaluwarsa.
// ------------------------------------------------------------------
export async function verifikasiTokenSesi(token) {
  try {
    const { payload } = await jwtVerify(token, KUNCI_RAHASIA);
    return payload;
  } catch (error) {
    return null;
  }
}

// ------------------------------------------------------------------
// PROSEDUR: menyimpan token sesi ke dalam cookie browser (httpOnly).
// ------------------------------------------------------------------
export async function tetapkanCookieSesi(token) {
  const cookieStore = await cookies();
  cookieStore.set(NAMA_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: UMUR_SESI_DETIK,
  });
}

// ------------------------------------------------------------------
// PROSEDUR: menghapus cookie sesi (logout).
// ------------------------------------------------------------------
export async function hapusCookieSesi() {
  const cookieStore = await cookies();
  cookieStore.delete(NAMA_COOKIE);
}

// ------------------------------------------------------------------
// FUNGSI: mengambil data user yang sedang login dari cookie (dipakai
// di Server Component / API route). Mengembalikan null jika belum login.
// ------------------------------------------------------------------
export async function ambilUserSesi() {
  const cookieStore = await cookies();
  const token = cookieStore.get(NAMA_COOKIE)?.value;
  if (!token) return null;
  return verifikasiTokenSesi(token);
}
