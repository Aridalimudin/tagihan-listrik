import Link from "next/link";
import { ambilUserSesi } from "@/lib/auth";
import { ambilSemuaPelanggan } from "@/lib/store";
import { hitungTotalSemuaTagihan, formatRupiah } from "@/lib/tarif";
import FormTambahPelanggan from "./FormTambahPelanggan";

export default async function Dashboard() {
  const sesi = await ambilUserSesi();
  const daftarPelanggan = await ambilSemuaPelanggan();
  const totalTagihan = hitungTotalSemuaTagihan(daftarPelanggan);
  const contohTagihan = formatRupiah(120 * 415);

  // Perhitungan Ringkasan Bulanan
  const totalPemakaian = daftarPelanggan.reduce((sum, p) => sum + (p.pemakaianKwh || 0), 0);
  const rataRataPemakaian = daftarPelanggan.length > 0
    ? (totalPemakaian / daftarPelanggan.length).toFixed(1)
    : 0;

  // Cari tagihan tertinggi
  let tagihanTertinggi = null;
  if (daftarPelanggan.length > 0) {
    tagihanTertinggi = [...daftarPelanggan].sort((a, b) => b.totalTagihan - a.totalTagihan)[0];
  }

  // Hitung sebaran golongan
  const sebaranGolongan = {};
  daftarPelanggan.forEach((p) => {
    const gol = p.golongan || "Lainnya";
    sebaranGolongan[gol] = (sebaranGolongan[gol] || 0) + 1;
  });

  const sebaranArray = Object.entries(sebaranGolongan).map(([golongan, jumlah]) => ({
    golongan,
    jumlah,
    persentase: Math.round((jumlah / daftarPelanggan.length) * 100),
  })).sort((a, b) => b.jumlah - a.jumlah);

  // Ambil 3 pelanggan terbaru
  const pelangganTerbaru = [...daftarPelanggan].reverse().slice(0, 3);

  return (
    <main className="flex-1 transition-colors">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 lg:px-8">
        {/* Welcome Section */}
        <section className="rounded-3xl border border-border/60 bg-surface/85 p-6 shadow-md shadow-indigo-500/5 backdrop-blur transition-all">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
                Dashboard Operasional
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Halo, {sesi?.username || "Pengguna"} 👋
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
                Kelola pelanggan, pilih golongan daya, dan pantau ringkasan penggunaan daya secara real-time dari satu tempat.
              </p>
            </div>

            <div className="rounded-2xl border border-accent/20 bg-background/50 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted">
                Contoh Cepat
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                450 VA · 120 kWh = {contohTagihan}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-background/50 p-5 transition hover:border-accent/30 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Jumlah Pelanggan
              </p>
              <p className="meter-digits mt-2 text-3xl font-bold text-foreground">
                {daftarPelanggan.length}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background/50 p-5 transition hover:border-accent/30 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Total Tagihan Bulanan
              </p>
              <p className="meter-digits mt-2 text-3xl font-bold text-accent">
                {formatRupiah(totalTagihan)}
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-background/50 p-5 transition hover:border-accent/30 shadow-sm">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Total Konsumsi Energi
              </p>
              <p className="meter-digits mt-2 text-3xl font-bold text-foreground">
                {totalPemakaian.toLocaleString("id-ID")} <span className="text-sm font-medium text-muted">kWh</span>
              </p>
            </div>
          </div>
        </section>

        {/* Dashboard Grid */}
        <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Kolom Kiri: Form Input Pelanggan */}
          <div className="rounded-[28px] border border-border/80 bg-surface/70 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
                  Input Pelanggan
                </p>
                <h2 className="mt-2 font-display text-xl font-bold text-foreground">
                  Tambah Data Pelanggan Baru
                </h2>
              </div>
              <span className="rounded-full border border-ok/40 bg-ok/10 px-3 py-1 text-xs font-semibold text-ok animate-pulse">
                Live
              </span>
            </div>

            <div className="mt-6">
              <FormTambahPelanggan />
            </div>
          </div>

          {/* Kolom Kanan: Ringkasan Bulanan & Analitik */}
          <div className="space-y-6">
            {/* Card 1: Ringkasan Analitik */}
            <div className="rounded-[28px] border border-border/80 bg-surface/70 p-6 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
                Ringkasan Bulanan
              </p>
              <h2 className="mt-2 font-display text-lg font-bold text-foreground">
                Statistik Penggunaan Daya
              </h2>

              <div className="mt-5 space-y-4">
                <div className="flex justify-between items-center rounded-2xl border border-border bg-background/50 p-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted font-semibold">Rata-rata Pemakaian</p>
                    <p className="mt-1 font-display text-xl font-bold text-foreground">{rataRataPemakaian} kWh</p>
                  </div>
                  <span className="text-2xl">⚡</span>
                </div>

                <div className="flex justify-between items-center rounded-2xl border border-border bg-background/50 p-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted font-semibold">Tagihan Tertinggi</p>
                    {tagihanTertinggi ? (
                      <>
                        <p className="mt-1 text-sm font-bold text-foreground">{tagihanTertinggi.nama}</p>
                        <p className="meter-digits text-xs font-semibold text-accent">{formatRupiah(tagihanTertinggi.totalTagihan)} ({tagihanTertinggi.pemakaianKwh} kWh)</p>
                      </>
                    ) : (
                      <p className="mt-1 text-sm text-muted">Belum ada data</p>
                    )}
                  </div>
                  <span className="text-2xl">🏆</span>
                </div>
              </div>
            </div>

            {/* Card 2: Distribusi Golongan Daya */}
            <div className="rounded-[28px] border border-border/80 bg-surface/70 p-6 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
                Analitik Golongan
              </p>
              <h2 className="mt-2 font-display text-lg font-bold text-foreground">
                Distribusi Golongan Daya
              </h2>

              <div className="mt-4 space-y-3">
                {daftarPelanggan.length === 0 ? (
                  <p className="text-xs text-muted">Belum ada data golongan terdaftar.</p>
                ) : (
                  sebaranArray.map((item) => (
                    <div key={item.golongan} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-foreground">{item.golongan}</span>
                        <span className="text-accent">{item.jumlah} Pelanggan ({item.persentase}%)</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-background overflow-hidden">
                        <div
                          className="h-full rounded-full bg-accent transition-all duration-500"
                          style={{ width: `${item.persentase}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Card 3: Pelanggan Terbaru */}
            <div className="rounded-[28px] border border-border/80 bg-surface/70 p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-accent">
                    Aktivitas
                  </p>
                  <h2 className="mt-1 font-display text-lg font-bold text-foreground">
                    Pelanggan Baru Ditambahkan
                  </h2>
                </div>
                <Link
                  href="/daftar"
                  className="text-xs font-bold text-accent hover:underline underline-offset-4"
                >
                  Lihat Semua
                </Link>
              </div>

              <div className="mt-4 divide-y divide-border">
                {pelangganTerbaru.length === 0 ? (
                  <p className="text-xs text-muted pt-2">Belum ada pelanggan ditambahkan.</p>
                ) : (
                  pelangganTerbaru.map((p) => (
                    <div key={p.id} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0">
                      <div>
                        <p className="text-xs font-bold text-foreground">{p.nama}</p>
                        <p className="text-[10px] text-muted">{p.golongan} · {p.pemakaianKwh} kWh</p>
                      </div>
                      <p className="meter-digits text-xs font-semibold text-accent">
                        {formatRupiah(p.totalTagihan)}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
