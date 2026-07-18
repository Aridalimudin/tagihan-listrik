import { NextResponse } from "next/server";
import { cariUserByUsername } from "@/lib/userStore";
import { cocokkanPassword, buatTokenSesi, tetapkanCookieSesi } from "@/lib/auth";

export async function POST(request) {
  const body = await request.json();
  const { username, password } = body;

  if (!username || !password) {
    return NextResponse.json(
      { error: ["Username dan password wajib diisi."] },
      { status: 400 }
    );
  }

  const user = await cariUserByUsername(username);
  if (!user) {
    return NextResponse.json(
      { error: ["Username atau password salah."] },
      { status: 401 }
    );
  }

  const passwordCocok = await cocokkanPassword(password, user.passwordHash);
  if (!passwordCocok) {
    return NextResponse.json(
      { error: ["Username atau password salah."] },
      { status: 401 }
    );
  }

  const token = await buatTokenSesi(user.username);
  await tetapkanCookieSesi(token);

  return NextResponse.json({
    data: { username: user.username, namaLengkap: user.namaLengkap },
  });
}
