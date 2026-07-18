import Link from "next/link";
import { redirect } from "next/navigation";
import { ambilUserSesi } from "@/lib/auth";
import { formatRupiah, DAFTAR_TARIF } from "@/lib/tarif";

export default async function Landing() {
  const sesi = await ambilUserSesi();
  if (sesi) {
    redirect("/dashboard");
  }

  return (
    <main className="flex-1 bg-background text-foreground transition-colors pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-24">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Sistem Pencatatan Listrik Rumah Tangga
          </div>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] sm:text-6xl tracking-tight">
            Voltase.
            <br />
            <span className="text-muted">Catat pemakaian daya,</span>
            <br />
            hitung tagihan otomatis.
          </h1>

          <p className="mt-5 max-w-xl text-base text-muted sm:text-lg leading-relaxed">
            Voltase memudahkan para pengelola kos, pemilik kontrakan, maupun kebutuhan rumah tangga mandiri untuk mencatat, menghitung, dan merekapitulasi estimasi tagihan listrik secara tepat waktu berdasarkan tarif resmi PLN.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110 shadow-sm shadow-accent/10 cursor-pointer"
            >
              Mulai Sekarang (Gratis)
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-surface-2 cursor-pointer shadow-sm"
            >
              Masuk ke Akun
            </Link>
          </div>
        </div>
      </section>

      {/* 3. CORE FEATURES */}
      <section className="mx-auto max-w-5xl px-6 py-16 border-b border-border">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Keunggulan</span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground">
            Fitur Utama Aplikasi Voltase
          </h2>
          <p className="mt-2 text-sm text-muted">Solusi pencatatan tagihan listrik yang dirancang khusus untuk kemudahan operasional Anda.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:border-accent/30 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-xl">
              ✍️
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">Input Pelanggan Mudah</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              Catat nama pelanggan, pilih golongan daya listrik PLN yang sesuai, dan input pemakaian kWh bulanan hanya dengan beberapa klik saja.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:border-accent/30 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-xl">
              ⚡
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">Kalkulasi Real-Time</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              Estimasi tagihan listrik langsung terhitung saat Anda mengetik kWh pemakaian. Mengurangi risiko salah hitung tarif per kWh.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm hover:border-accent/30 transition-all duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-xl">
              📊
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">Analitik &amp; Ringkasan</h3>
            <p className="mt-2 text-xs text-muted leading-relaxed">
              Pantau total pengeluaran energi, rata-rata konsumsi listrik bulanan, serta sebaran golongan daya pelanggan lewat grafik dashboard yang interaktif.
            </p>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="mx-auto max-w-5xl px-6 py-16 border-b border-border">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Alur Kerja</span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground">
            3 Langkah Mudah Memulai
          </h2>
          <p className="mt-2 text-sm text-muted">Ikuti alur kerja berikut untuk mulai mengelola tagihan kelistrikan.</p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-3 relative">
          <div className="text-center relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-sm font-bold text-white shadow-sm shadow-accent/10">
              1
            </div>
            <h3 className="mt-4 text-sm font-bold text-foreground">Daftarkan Akun Anda</h3>
            <p className="mt-2 text-xs text-muted px-4 leading-relaxed">
              Buat akun administrator baru untuk menjaga keamanan pencatatan data dan rekapitulasi Anda.
            </p>
          </div>

          <div className="text-center relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-sm font-bold text-white shadow-sm shadow-accent/10">
              2
            </div>
            <h3 className="mt-4 text-sm font-bold text-foreground">Input Data Pemakaian</h3>
            <p className="mt-2 text-xs text-muted px-4 leading-relaxed">
              Masukkan nama pelanggan beserta konsumsi daya meteran listrik mereka dalam satuan kWh setiap bulannya.
            </p>
          </div>

          <div className="text-center relative">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-sm font-bold text-white shadow-sm shadow-accent/10">
              3
            </div>
            <h3 className="mt-4 text-sm font-bold text-foreground">Cetak / Pantau Tagihan</h3>
            <p className="mt-2 text-xs text-muted px-4 leading-relaxed">
              Pantau laporan bulanan dan hapus data tagihan yang sudah tidak aktif atau lunas dengan cepat di tabel histori.
            </p>
          </div>
        </div>
      </section>

      {/* 5. TARIF REFERENCES */}
      <section className="mx-auto max-w-5xl px-6 py-16 border-b border-border">
        <div className="text-center md:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Referensi Tarif
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Aturan Tarif Listrik PLN Terkini
          </h2>
          <p className="mt-1 text-sm text-muted">
            Acuan tarif per kWh resmi yang dipakai secara otomatis oleh sistem kalkulator Voltase.
          </p>
        </div>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold">Golongan</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-right">
                  Tarif / kWh
                </th>
              </tr>
            </thead>
            <tbody>
              {DAFTAR_TARIF.map((tarif) => (
                <tr key={tarif.id} className="border-b border-border last:border-0 hover:bg-surface-2/40 transition-colors">
                  <td className="px-4 sm:px-6 py-3.5 sm:py-4 font-medium text-foreground">{tarif.golongan}</td>
                  <td className="meter-digits px-4 sm:px-6 py-3.5 sm:py-4 text-right text-accent font-semibold">
                    {formatRupiah(tarif.tarifPerKwh)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
