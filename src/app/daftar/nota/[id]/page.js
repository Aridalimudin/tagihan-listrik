import { ambilSemuaPelanggan } from "@/lib/store";
import { formatRupiah } from "@/lib/tarif";
import Link from "next/link";
import { redirect } from "next/navigation";
import TombolCetak from "@/components/TombolCetak";

// Fungsi pembantu terbilang untuk kuitansi resmi
function formatTerbilang(angka) {
  const bil = ["", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"];
  
  if (angka === 0) return "Nol Rupiah";
  
  function konversi(n) {
    if (n < 12) return bil[n];
    if (n < 20) return bil[n - 10] + " Belas";
    if (n < 100) return bil[Math.floor(n / 10)] + " Puluh " + bil[n % 10];
    if (n < 200) return "Seratus " + konversi(n - 100);
    if (n < 1000) return bil[Math.floor(n / 100)] + " Ratus " + konversi(n % 100);
    if (n < 2000) return "Seribu " + konversi(n - 1000);
    if (n < 1000000) return konversi(Math.floor(n / 1000)) + " Ribu " + konversi(n % 1000);
    if (n < 1000000000) return konversi(Math.floor(n / 1000000)) + " Juta " + konversi(n % 1000000);
    return "";
  }

  const hasil = konversi(angka).replace(/\s+/g, " ").trim();
  return hasil + " Rupiah";
}

export default async function NotaPrint({ params }) {
  const { id } = await params;
  const daftarPelanggan = await ambilSemuaPelanggan();
  const pelanggan = daftarPelanggan.find((p) => p.id === id);

  if (!pelanggan) {
    redirect("/daftar");
  }

  // Backup jika bulan/tahun tidak ada pada data pelanggan lama
  const dateObj = new Date(pelanggan.tanggal);
  const daftarBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const bulanNama = pelanggan.bulan || daftarBulan[dateObj.getMonth()];
  const tahunNama = pelanggan.tahun || dateObj.getFullYear();

  const printScript = `window.print()`;

  return (
    <main className="flex-1 bg-surface-2/40 py-10 transition-colors md:py-16">
      <div className="mx-auto max-w-2xl px-6">
        
        {/* Navigation / Header Actions (Hidden on Print) */}
        <div className="no-print mb-6 flex items-center justify-between gap-4">
          <Link
            href="/daftar"
            className="text-sm font-semibold text-muted hover:text-foreground transition flex items-center gap-1.5"
          >
            ← Kembali ke Daftar
          </Link>
          <TombolCetak />
        </div>

        {/* KUITANSI INVOICE CONTAINER */}
        <div className="print-nota rounded-2xl border border-border bg-surface p-5 sm:p-8 shadow-sm relative overflow-hidden">
          
          {/* Watermark Logo (Hidden on Print, sent to back z-0) */}
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/5 flex items-center justify-center text-3xl select-none no-print z-0">
            ⚡
          </div>

          {/* Header (Forced flex-row to prevent wrapping on print/mobile) */}
          <div className="relative z-10 flex flex-row justify-between items-start gap-2">
            <div>
              <h1 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-1.5 sm:gap-2">
                <span className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-accent text-[10px] sm:text-xs text-white">⚡</span>
                Voltase
              </h1>
              <p className="mt-1 text-[10px] sm:text-xs text-muted">Sistem Manajemen Kelistrikan</p>
            </div>
            <div className="text-right">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-accent">Kuitansi</h2>
              <p className="mt-1 text-[10px] sm:text-xs text-muted">ID: <span className="font-mono text-foreground font-semibold uppercase">{pelanggan.id}</span></p>
            </div>
          </div>

          <hr className="my-6 border-border" />

          {/* Metadata Grid */}
          <div className="grid gap-6 sm:grid-cols-2 text-sm text-foreground">
            <div className="space-y-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Nama Pelanggan</p>
                <p className="mt-0.5 font-bold text-foreground">{pelanggan.nama}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Golongan / Daya</p>
                <p className="mt-0.5 font-medium">{pelanggan.golongan} ({pelanggan.daya})</p>
              </div>
            </div>
            <div className="space-y-2 sm:text-right">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Bulan Periode</p>
                <p className="mt-0.5 font-bold text-accent">{bulanNama} {tahunNama}</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Tanggal Cetak</p>
                <p className="mt-0.5 font-medium text-muted">
                  {new Date().toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Table Breakdown */}
          <div className="mt-8 rounded-xl border border-border overflow-x-auto bg-background/30">
            <table className="w-full min-w-[500px] text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold uppercase tracking-wider text-muted">
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3">Deskripsi Layanan</th>
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-right">Volume</th>
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-right">Tarif / kWh</th>
                  <th className="px-3 sm:px-4 py-2.5 sm:py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-foreground">
                  <td className="px-3 sm:px-4 py-3 sm:py-4 font-medium">
                    Pemakaian Listrik Mandiri <span className="text-[10px] text-muted block mt-0.5">Golongan R-1</span>
                  </td>
                  <td className="meter-digits px-3 sm:px-4 py-3 sm:py-4 text-right">{pelanggan.pemakaianKwh} kWh</td>
                  <td className="meter-digits px-3 sm:px-4 py-3 sm:py-4 text-right">{formatRupiah(pelanggan.tarifPerKwh || 1352)}</td>
                  <td className="meter-digits px-3 sm:px-4 py-3 sm:py-4 text-right font-semibold text-accent">
                    {formatRupiah(pelanggan.totalTagihan)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Terbilang & Total */}
          <div className="mt-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4 rounded-xl border border-border/80 bg-surface-2/30 p-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Terbilang</p>
              <p className="mt-1 text-xs italic font-medium text-foreground leading-relaxed">
                "{formatTerbilang(pelanggan.totalTagihan)}"
              </p>
            </div>
            <div className="md:text-right shrink-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Jumlah Tagihan</p>
              <p className="meter-digits mt-1 text-2xl font-bold text-accent">
                {formatRupiah(pelanggan.totalTagihan)}
              </p>
            </div>
          </div>

          {/* Signatures & Notes */}
          <div className="mt-10 flex justify-between items-end gap-6 text-sm text-foreground">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Catatan Penting</p>
              <p className="mt-1 text-[11px] text-muted max-w-xs leading-relaxed">
                Kuitansi ini merupakan bukti pembayaran sah yang dikeluarkan oleh Voltase. Pastikan lembar ini disimpan sebagai arsip pribadi.
              </p>
            </div>
            <div className="text-center w-40 shrink-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Penerima Pembayaran</p>
              <div className="h-16" />
              <p className="font-bold underline text-foreground text-xs uppercase">Administrator</p>
              <p className="text-[9px] text-muted font-medium mt-0.5">Voltase System Office</p>
            </div>
          </div>

        </div>
      </div>

      {/* CSS Cetak Khusus (Untuk Sembunyikan Navigasi dan Footer saat dicetak) */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @media print {
            .no-print, header, footer {
              display: none !important;
            }
            html, body {
              background: white !important;
              color: black !important;
              width: 100% !important;
              margin: 0 !important;
              padding: 0 !important;
            }
            .print-nota {
              border: none !important;
              box-shadow: none !important;
              padding: 0 !important;
              background: transparent !important;
              width: 100% !important;
              max-width: 100% !important;
              margin: 0 !important;
            }
            main {
              padding: 0 !important;
              background: transparent !important;
              width: 100% !important;
            }
          }
        `
      }} />
    </main>
  );
}
