"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();

  const [namaLengkap, setNamaLengkap] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pesanError, setPesanError] = useState([]);
  const [sedangProses, setSedangProses] = useState(false);
  const [suksesDaftar, setSuksesDaftar] = useState(false);

  async function tanganiSubmit(event) {
    event.preventDefault();
    setPesanError([]);
    setSedangProses(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ namaLengkap, username, password }),
      });
      const hasil = await response.json();

      if (!response.ok) {
        setPesanError(hasil.error || ["Gagal mendaftar, coba lagi."]);
        return;
      }

      setSuksesDaftar(true);
    } catch (error) {
      setPesanError(["Gagal terhubung ke server."]);
    } finally {
      setSedangProses(false);
    }
  }

  if (suksesDaftar) {
    return (
      <main className="flex flex-1 items-center justify-center px-6 py-14">
        <div className="w-full max-w-md text-center rounded-2xl border border-border bg-surface p-8 shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ok/10 text-ok">
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="mt-6 font-display text-2xl font-bold text-foreground">
            Akun Berhasil Dibuat!
          </h1>
          <p className="mt-4 text-sm text-muted leading-relaxed">
            Akun Anda telah berhasil terdaftar ke dalam sistem <strong>Voltase</strong>. Silakan masuk menggunakan username dan password Anda untuk mulai mencatat pelanggan dan mengelola tagihan listrik.
          </p>
          <div className="mt-8">
            <Link
              href="/login"
              className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 shadow-sm"
            >
              Masuk Sekarang
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-14">
      <div className="w-full max-w-sm">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Daftar
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground">
          Buat akun baru
        </h1>
        <p className="mt-2 text-sm text-muted">
          Daftar untuk mulai mencatat pelanggan dan tagihan listrik.
        </p>

        <form
          onSubmit={tanganiSubmit}
          className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm"
        >
          <div>
            <label htmlFor="namaLengkap" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Nama Lengkap
            </label>
            <input
              id="namaLengkap"
              type="text"
              required
              value={namaLengkap}
              onChange={(e) => setNamaLengkap(e.target.value)}
              placeholder="cth. Budi Santoso"
              className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20"
            />
          </div>

          <div>
            <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="cth. budi (tanpa spasi)"
              className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="minimal 6 karakter"
              className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20"
            />
          </div>

          {pesanError.length > 0 && (
            <ul className="space-y-1 rounded-xl border border-danger/20 bg-danger/5 px-4 py-3 text-xs text-danger">
              {pesanError.map((pesan, index) => (
                <li key={index}>• {pesan}</li>
              ))}
            </ul>
          )}

          <button
            type="submit"
            disabled={sedangProses}
            className="w-full rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 shadow-sm disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
          >
            {sedangProses ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Memproses...
              </>
            ) : (
              "Daftar"
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-accent hover:underline underline-offset-4">
            Masuk di sini
          </Link>
        </p>
      </div>
    </main>
  );
}
