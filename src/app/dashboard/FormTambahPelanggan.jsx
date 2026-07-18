"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DAFTAR_TARIF, formatRupiah } from "@/lib/tarif";

export default function FormTambahPelanggan() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [idGolongan, setIdGolongan] = useState("");
  const [pemakaianKwh, setPemakaianKwh] = useState("");

  const daftarBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const tahunSekarang = new Date().getFullYear();
  const daftarTahun = [tahunSekarang - 1, tahunSekarang, tahunSekarang + 1, tahunSekarang + 2];

  const [bulan, setBulan] = useState(daftarBulan[new Date().getMonth()]);
  const [tahun, setTahun] = useState(tahunSekarang.toString());

  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);
  const [pesanError, setPesanError] = useState([]);
  const [hasilTagihan, setHasilTagihan] = useState(null);

  const tarifTerpilih = DAFTAR_TARIF.find((t) => t.id === idGolongan);
  const estimasiTagihan =
    tarifTerpilih && pemakaianKwh
      ? Number(pemakaianKwh) * tarifTerpilih.tarifPerKwh
      : null;
  const jumlahPemakaian = Number(pemakaianKwh || 0);

  async function tanganiSubmit(event) {
    event.preventDefault();
    setPesanError([]);
    setSedangMenyimpan(true);

    try {
      const response = await fetch("/api/pelanggan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, idGolongan, pemakaianKwh, bulan, tahun }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        setPesanError(hasil.error || ["Terjadi kesalahan, coba lagi."]);
        return;
      }

      setHasilTagihan(hasil.data);
      setNama("");
      setIdGolongan("");
      setPemakaianKwh("");
      router.refresh();
    } catch (error) {
      setPesanError(["Gagal terhubung ke server."]);
    } finally {
      setSedangMenyimpan(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={tanganiSubmit}
        className="space-y-5 rounded-3xl border border-border/70 bg-background/50 p-5 sm:p-6"
      >
        <div>
          <label htmlFor="nama" className="block text-xs font-semibold uppercase tracking-wider text-muted">
            Nama Pelanggan
          </label>
          <input
            id="nama"
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="cth. Budi Santoso"
            className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="bulan" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Bulan Periode
            </label>
            <select
              id="bulan"
              value={bulan}
              onChange={(e) => setBulan(e.target.value)}
              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20 cursor-pointer text-foreground"
            >
              {daftarBulan.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="tahun" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Tahun Periode
            </label>
            <select
              id="tahun"
              value={tahun}
              onChange={(e) => setTahun(e.target.value)}
              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20 cursor-pointer text-foreground"
            >
              {daftarTahun.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="golongan" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Golongan Daya
            </label>
            <select
              id="golongan"
              required
              value={idGolongan}
              onChange={(e) => setIdGolongan(e.target.value)}
              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20 cursor-pointer"
            >
              <option value="">— Pilih —</option>
              {DAFTAR_TARIF.map((tarif) => (
                <option key={tarif.id} value={tarif.id}>
                  {tarif.golongan}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pemakaian" className="block text-xs font-semibold uppercase tracking-wider text-muted">
              Pemakaian Bulan Ini (kWh)
            </label>
            <input
              id="pemakaian"
              type="number"
              min="0"
              step="0.1"
              required
              value={pemakaianKwh}
              onChange={(e) => setPemakaianKwh(e.target.value)}
              placeholder="cth. 120"
              className="mt-2 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm outline-none transition focus:border-accent focus:ring-1 focus:ring-accent/20"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-accent/20 bg-surface/80 px-4 py-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-muted">
                Estimasi tagihan
              </p>
              <p className="meter-digits mt-2 text-2xl font-bold text-accent">
                {estimasiTagihan !== null ? formatRupiah(estimasiTagihan) : "Rp 0"}
              </p>
            </div>
            <span className="rounded-full border border-border/70 bg-background/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              {tarifTerpilih ? tarifTerpilih.golongan : "Belum dipilih"}
            </span>
          </div>

          <p className="mt-3 text-sm text-muted">
            {tarifTerpilih && jumlahPemakaian > 0
              ? `Contoh perhitungan: ${tarifTerpilih.golongan} • ${jumlahPemakaian} kWh`
              : "Pilih golongan daya dan masukkan pemakaian untuk melihat perkiraan tagihan bulanan."}
          </p>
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
          disabled={sedangMenyimpan}
          className="w-full rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 shadow-sm disabled:opacity-60 sm:w-auto cursor-pointer flex items-center justify-center gap-2"
        >
          {sedangMenyimpan ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Menyimpan...
            </>
          ) : (
            "Simpan & Hitung Tagihan"
          )}
        </button>
      </form>

      {hasilTagihan && (
        <div className="mt-6 rounded-3xl border border-ok/40 bg-ok/10 p-6">
          <p className="text-sm font-medium text-ok">
            Data pelanggan berhasil disimpan ✓
          </p>
          <p className="mt-2 font-display text-lg font-semibold">
            {hasilTagihan.nama}
          </p>
          <p className="text-sm text-muted">
            {hasilTagihan.golongan} · {hasilTagihan.pemakaianKwh} kWh {hasilTagihan.bulan ? `· ${hasilTagihan.bulan} ${hasilTagihan.tahun}` : ""}
          </p>
          <p className="meter-digits mt-2 text-2xl font-bold text-accent">
            {formatRupiah(hasilTagihan.totalTagihan)}
          </p>
        </div>
      )}
    </div>
  );
}
