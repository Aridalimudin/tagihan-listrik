import { ambilSemuaPelanggan } from "@/lib/store";
import { formatRupiah } from "@/lib/tarif";
import Link from "next/link";
import { redirect } from "next/navigation";

const mapBulan = {
  "Januari": 0, "Februari": 1, "Maret": 2, "April": 3, "Mei": 4, "Juni": 5,
  "Juli": 6, "Agustus": 7, "September": 8, "Oktober": 9, "November": 10, "Desember": 11
};

export default async function TrenPelanggan({ params }) {
  const { nama } = await params;
  const namaPelanggan = decodeURIComponent(nama);
  
  const allPelanggan = await ambilSemuaPelanggan();
  const riwayat = allPelanggan.filter(
    (p) => p.nama.toLowerCase() === namaPelanggan.toLowerCase()
  );

  if (riwayat.length === 0) {
    redirect("/daftar");
  }

  // Urutkan riwayat berdasarkan Tahun (kecil ke besar) dan Bulan
  riwayat.sort((a, b) => {
    const tahunA = a.tahun || new Date(a.tanggal).getFullYear();
    const tahunB = b.tahun || new Date(b.tanggal).getFullYear();
    if (tahunA !== tahunB) {
      return tahunA - tahunB;
    }
    const idxA = a.bulan ? mapBulan[a.bulan] : new Date(a.tanggal).getMonth();
    const idxB = b.bulan ? mapBulan[b.bulan] : new Date(b.tanggal).getMonth();
    return idxA - idxB;
  });

  // Hitung akumulasi tahunan (hitung pertahun)
  const rekapTahunan = {};
  let totalPemakaianSemua = 0;
  let totalTagihanSemua = 0;

  riwayat.forEach((p) => {
    const th = p.tahun || new Date(p.tanggal).getFullYear();
    if (!rekapTahunan[th]) {
      rekapTahunan[th] = { tahun: th, totalKwh: 0, totalBiaya: 0, totalPelanggan: 0 };
    }
    rekapTahunan[th].totalKwh += p.pemakaianKwh || 0;
    rekapTahunan[th].totalBiaya += p.totalTagihan || 0;
    rekapTahunan[th].totalPelanggan += 1;

    totalPemakaianSemua += p.pemakaianKwh || 0;
    totalTagihanSemua += p.totalTagihan || 0;
  });

  const rekapArray = Object.values(rekapTahunan).sort((a, b) => b.tahun - a.tahun);
  const rataRataKwh = (totalPemakaianSemua / riwayat.length).toFixed(1);

  // Generate SVG Line Chart Data (kWh)
  const chartWidth = 600;
  const chartHeight = 240;
  const paddingLeft = 60;
  const paddingRight = 40;
  const paddingTop = 30;
  const paddingBottom = 40;
  
  const drawableWidth = chartWidth - paddingLeft - paddingRight;
  const drawableHeight = chartHeight - paddingTop - paddingBottom;

  const kwhVals = riwayat.map((p) => p.pemakaianKwh);
  const maxKwh = Math.max(...kwhVals, 10); // Min max 10
  const minKwh = 0;

  const points = riwayat.map((p, idx) => {
    const x = paddingLeft + (riwayat.length > 1 ? (idx * drawableWidth) / (riwayat.length - 1) : drawableWidth / 2);
    const y = chartHeight - paddingBottom - ((p.pemakaianKwh - minKwh) * drawableHeight) / (maxKwh - minKwh);
    return {
      x,
      y,
      kwh: p.pemakaianKwh,
      label: `${p.bulan ? p.bulan.slice(0, 3) : "Awal"} '${(p.tahun || 2026).toString().slice(2)}`,
    };
  });

  let pathD = "";
  let areaD = "";
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map((pt) => `L ${pt.x} ${pt.y}`).join(" ");
    areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight - paddingBottom} L ${points[0].x} ${chartHeight - paddingBottom} Z`;
  }

  return (
    <main className="flex-1 bg-background text-foreground transition-colors pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
        
        {/* Breadcrumbs */}
        <Link
          href="/daftar"
          className="text-sm font-semibold text-muted hover:text-foreground transition flex items-center gap-1.5"
        >
          ← Kembali ke Daftar
        </Link>

        {/* Header */}
        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Analisis Penggunaan</span>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Tren Riwayat: {namaPelanggan}
            </h1>
            <p className="mt-1 text-sm text-muted">
              Analisis rekapitulasi data pemakaian daya dan total tagihan bulanan.
            </p>
          </div>
        </div>

        {/* Metrics Overview */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Rata-rata Konsumsi</p>
            <p className="meter-digits mt-2 text-2xl font-bold text-foreground">
              {rataRataKwh} <span className="text-sm font-medium text-muted">kWh/bln</span>
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Akumulasi Pemakaian</p>
            <p className="meter-digits mt-2 text-2xl font-bold text-foreground">
              {totalPemakaianSemua.toLocaleString("id-ID")} <span className="text-sm font-medium text-muted">kWh</span>
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Total Pembayaran</p>
            <p className="meter-digits mt-2 text-2xl font-bold text-accent">
              {formatRupiah(totalTagihanSemua)}
            </p>
          </div>
        </div>

        {/* 1. GRAFIK TREN BULANAN (kWh) */}
        <section className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-sm">
          <h2 className="font-display text-lg font-bold text-foreground mb-4">
            Grafik Konsumsi Energi Listrik (kWh)
          </h2>
          
          {riwayat.length === 0 ? (
            <div className="py-20 text-center text-sm text-muted">Belum ada riwayat grafik.</div>
          ) : (
            <div className="w-full overflow-x-auto">
              <div className="min-w-[600px] py-2">
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto overflow-visible select-none">
                  {/* Grid Lines */}
                  {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                    const y = paddingTop + ratio * drawableHeight;
                    const val = Math.round(maxKwh - ratio * (maxKwh - minKwh));
                    return (
                      <g key={i}>
                        <line
                          x1={paddingLeft}
                          y1={y}
                          x2={chartWidth - paddingRight}
                          y2={y}
                          stroke="var(--border)"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                        <text
                          x={paddingLeft - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="font-mono text-[10px] fill-muted font-medium"
                        >
                          {val}
                        </text>
                      </g>
                    );
                  })}

                  {/* Shaded Area under the line */}
                  {points.length > 1 && (
                    <path
                      d={areaD}
                      fill="url(#chart-glow)"
                      opacity="0.3"
                    />
                  )}

                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--accent)" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Main Line */}
                  {points.length > 1 && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}

                  {/* Nodes / Dots */}
                  {points.map((pt, idx) => (
                    <g key={idx} className="group">
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="6"
                        fill="var(--surface)"
                        stroke="var(--accent)"
                        strokeWidth="3"
                        className="transition-all duration-300 hover:r-8 cursor-pointer"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 12}
                        textAnchor="middle"
                        className="font-mono text-[10px] font-bold fill-accent"
                      >
                        {pt.kwh}
                      </text>
                      <text
                        x={pt.x}
                        y={chartHeight - paddingBottom + 18}
                        textAnchor="middle"
                        className="text-[10px] font-semibold fill-muted"
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}

                  {/* Axis Baseline */}
                  <line
                    x1={paddingLeft}
                    y1={chartHeight - paddingBottom}
                    x2={chartWidth - paddingRight}
                    y2={chartHeight - paddingBottom}
                    stroke="var(--border)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
          )}
        </section>

        {/* 2. REKAPITULASI TAHUNAN (Hitung Pertahun) */}
        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">
            Rekapitulasi Pemakaian &amp; Biaya Pertahun
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rekapArray.map((rekap) => (
              <div key={rekap.tahun} className="rounded-2xl border border-border bg-surface p-5 shadow-sm relative overflow-hidden transition hover:border-accent/30">
                <div className="absolute right-3 top-3 h-10 w-10 bg-accent/5 rounded-full flex items-center justify-center font-bold text-accent text-sm">
                  {rekap.tahun}
                </div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">Tahun Buku {rekap.tahun}</h3>
                
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Total Konsumsi</span>
                    <span className="font-semibold text-foreground">{rekap.totalKwh.toLocaleString("id-ID")} kWh</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Rata-rata / Bulan</span>
                    <span className="font-semibold text-foreground">{(rekap.totalKwh / rekap.totalPelanggan).toFixed(1)} kWh</span>
                  </div>
                  <hr className="border-border/50 my-1" />
                  <div className="flex justify-between text-sm items-end">
                    <span className="text-muted">Total Tagihan</span>
                    <span className="font-bold text-accent text-base">{formatRupiah(rekap.totalBiaya)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. DAFTAR RIWAYAT LENGKAP */}
        <section className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-sm overflow-hidden">
          <h2 className="font-display text-xl font-bold text-foreground mb-4">
            Daftar Lengkap Riwayat Tagihan
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-sm text-left">
              <thead>
                <tr className="border-b border-border text-xs font-semibold uppercase tracking-wider text-muted">
                  <th className="pb-3">Bulan Periode</th>
                  <th className="pb-3">Golongan</th>
                  <th className="pb-3 text-right">Pemakaian</th>
                  <th className="pb-3 text-right">Total Tagihan</th>
                  <th className="pb-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {riwayat.map((p) => (
                  <tr key={p.id} className="text-foreground hover:bg-surface-2/30 transition-colors">
                    <td className="py-3.5 font-bold text-foreground">
                      {p.bulan && p.tahun ? `${p.bulan} ${p.tahun}` : "Awal / Lainnya"}
                    </td>
                    <td className="py-3.5 text-muted">{p.golongan}</td>
                    <td className="meter-digits py-3.5 text-right font-medium">{p.pemakaianKwh} kWh</td>
                    <td className="meter-digits py-3.5 text-right font-semibold text-accent">{formatRupiah(p.totalTagihan)}</td>
                    <td className="py-3.5 text-right">
                      <Link
                        href={`/daftar/nota/${p.id}`}
                        className="text-xs font-bold text-accent hover:underline"
                      >
                        📄 Cetak Nota
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </main>
  );
}
