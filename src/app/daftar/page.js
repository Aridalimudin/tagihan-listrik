import { ambilSemuaPelanggan } from "@/lib/store";
import { hitungTotalSemuaTagihan, formatRupiah } from "@/lib/tarif";
import DaftarTabel from "./DaftarTabel";
import Link from "next/link";

export default async function DaftarPelanggan() {
  const daftarPelanggan = await ambilSemuaPelanggan();
  const totalTagihan = hitungTotalSemuaTagihan(daftarPelanggan);

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14">
        <Link
          href="/dashboard"
          className="text-xs font-semibold text-muted hover:text-foreground transition underline underline-offset-4"
        >
          ← Kembali ke Menu Utama
        </Link>
        <div className="mt-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Output
          </span>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Daftar Pelanggan &amp; Tagihan
          </h1>
        </div>
        <p className="mt-3 text-sm text-muted">
          Seluruh data pelanggan yang tersimpan, urut dari yang terakhir
          ditambahkan.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px] rounded-2xl border border-border bg-surface px-5 py-4 shadow-sm">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              Jumlah Pelanggan
            </span>
            <p className="meter-digits mt-1 text-2xl font-bold text-foreground">
              {daftarPelanggan.length}
            </p>
          </div>
          <div className="flex-1 min-w-[200px] rounded-2xl border border-border bg-surface px-5 py-4 shadow-sm">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
              Total Tagihan
            </span>
            <p className="meter-digits mt-1 text-2xl font-bold text-accent">
              {formatRupiah(totalTagihan)}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <DaftarTabel daftarPelanggan={[...daftarPelanggan].reverse()} />
        </div>
      </div>
    </main>
  );
}
