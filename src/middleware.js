// src/middleware.js
import { NextResponse } from "next/server";
import { verifikasiTokenSesi } from "@/lib/auth";

// Halaman yang HARUS login dulu untuk bisa diakses.
export const config = {
  matcher: ["/dashboard/:path*", "/daftar/:path*"],
};

export async function middleware(request) {
  const token = request.cookies.get("session")?.value;
  const sesi = token ? await verifikasiTokenSesi(token) : null;

  if (!sesi) {
    const urlLogin = new URL("/login", request.url);
    urlLogin.searchParams.set("dari", request.nextUrl.pathname);
    return NextResponse.redirect(urlLogin);
  }

  return NextResponse.next();
}