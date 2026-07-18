"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pesanError, setPesanError] = useState([]);
  const [sedangProses, setSedangProses] = useState(false);
  const [suksesMasuk, setSuksesMasuk] = useState(false);

  async function tanganiSubmit(event) {
    event.preventDefault();
    setPesanError([]);
    setSedangProses(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const hasil = await response.json();

      if (!response.ok) {
        setPesanError(hasil.error || ["Gagal masuk, coba lagi."]);
        setSedangProses(false);
        return;
      }

      setSuksesMasuk(true);
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1500);
    } catch (error) {
      setPesanError(["Gagal terhubung ke server."]);
      setSedangProses(false);
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-14">
      <div className="w-full max-w-sm">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Masuk
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground">
          Selamat datang kembali
        </h1>
        <p className="mt-2 text-sm text-muted">
          Masuk untuk mencatat dan melihat data tagihan listrik.
        </p>

        <form
          onSubmit={tanganiSubmit}
          className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm"
        >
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
              placeholder="cth. budi"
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
              placeholder="••••••••"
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
            disabled={sedangProses || suksesMasuk}
            className={`w-full rounded-xl px-5 py-3 text-sm font-semibold text-white transition-all duration-300 shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
              suksesMasuk
                ? "bg-ok"
                : "bg-accent hover:brightness-110 disabled:opacity-60"
            }`}
          >
            {suksesMasuk ? (
              <>
                <svg className="h-5 w-5 text-white animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Berhasil Masuk!
              </>
            ) : sedangProses ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Memproses...
              </>
            ) : (
              "Masuk"
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          Belum punya akun?{" "}
          <Link href="/register" className="font-semibold text-accent hover:underline underline-offset-4">
            Daftar di sini
          </Link>
        </p>
      </div>
    </main>
  );
}
