import { NextResponse } from "next/server";
import { cariUserByUsername, simpanUser } from "@/lib/userStore";
import { hashPassword, buatTokenSesi, tetapkanCookieSesi } from "@/lib/auth";

// PROSEDUR validasi input register, tidak mengembalikan nilai selain
// daftar pesan error (array kosong berarti valid).
function validasiInputRegister(namaLengkap, username, password) {
  const pesanError = [];

  if (!namaLengkap || namaLengkap.trim().length < 3) {
    pesanError.push("Nama lengkap minimal 3 karakter.");
  }
  if (!username || username.trim().length < 4) {
    pesanError.push("Username minimal 4 karakter.");
  }
  if (username && /\s/.test(username)) {
    pesanError.push("Username tidak boleh mengandung spasi.");
  }
  if (!password || password.length < 6) {
    pesanError.push("Password minimal 6 karakter.");
  }

  return pesanError;
}

export async function POST(request) {
  const body = await request.json();
  const { namaLengkap, username, password } = body;

  const pesanError = validasiInputRegister(namaLengkap, username, password);
  if (pesanError.length > 0) {
    return NextResponse.json({ error: pesanError }, { status: 400 });
  }

  const userTerdaftar = await cariUserByUsername(username);
  if (userTerdaftar) {
    return NextResponse.json(
      { error: ["Username sudah dipakai, pilih username lain."] },
      { status: 400 }
    );
  }

  const passwordHash = await hashPassword(password);

  const userBaru = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    namaLengkap: namaLengkap.trim(),
    username: username.trim(),
    passwordHash,
    dibuatPada: new Date().toISOString(),
  };

  await simpanUser(userBaru);

  return NextResponse.json(
    { data: { username: userBaru.username, namaLengkap: userBaru.namaLengkap } },
    { status: 201 }
  );
}
