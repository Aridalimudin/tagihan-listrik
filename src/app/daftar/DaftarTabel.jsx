"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatRupiah } from "@/lib/tarif";
import Link from "next/link";

export default function DaftarTabel({ daftarPelanggan }) {
  const router = useRouter();
  const [sedangHapus, setSedangHapus] = useState(null);

  // PROSEDUR: menghapus data pelanggan, tidak mengembalikan nilai
  async function tanganiHapus(id) {
    if (!confirm("Apakah Anda yakin ingin menghapus data tagihan ini?")) {
      return;
    }
    setSedangHapus(id);
    try {
      await fetch(`/api/pelanggan/${id}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setSedangHapus(null);
    }
  }

  if (daftarPelanggan.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-surface px-6 py-14 text-center shadow-sm">
        <p className="text-sm text-muted">
          Belum ada data pelanggan. Tambahkan data pertama Anda.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-sm">
      <table className="w-full min-w-[768px] text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-2 text-left text-xs font-semibold uppercase tracking-wider text-muted">
            <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold">Nama</th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold">Golongan</th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold">Periode</th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-right">Pemakaian</th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-right">Tagihan</th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {/* PERULANGAN: menampilkan setiap elemen array pelanggan sebagai baris tabel */}
          {daftarPelanggan.map((pelanggan) => (
            <tr key={pelanggan.id} className="border-b border-border last:border-0 hover:bg-surface-2/40 transition-colors">
              <td className="px-4 sm:px-6 py-3.5 sm:py-4 font-semibold text-foreground">
                <Link href={`/daftar/tren/${encodeURIComponent(pelanggan.nama)}`} className="hover:text-accent transition-colors">
                  {pelanggan.nama}
                </Link>
              </td>
              <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-muted">{pelanggan.golongan}</td>
              <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-foreground font-medium">
                {pelanggan.bulan && pelanggan.tahun ? `${pelanggan.bulan} ${pelanggan.tahun}` : "-"}
              </td>
              <td className="meter-digits px-4 sm:px-6 py-3.5 sm:py-4 text-right text-foreground font-medium">
                {pelanggan.pemakaianKwh} kWh
              </td>
              <td className="meter-digits px-4 sm:px-6 py-3.5 sm:py-4 text-right text-accent font-semibold">
                {formatRupiah(pelanggan.totalTagihan)}
              </td>
              <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-right">
                <div className="flex justify-end gap-3.5">
                  <Link
                    href={`/daftar/nota/${pelanggan.id}`}
                    className="text-xs font-bold text-accent hover:underline cursor-pointer"
                  >
                    📄 Nota
                  </Link>
                  <Link
                    href={`/daftar/tren/${encodeURIComponent(pelanggan.nama)}`}
                    className="text-xs font-bold text-accent hover:underline cursor-pointer"
                  >
                    📈 Tren
                  </Link>
                  <button
                    onClick={() => tanganiHapus(pelanggan.id)}
                    disabled={sedangHapus === pelanggan.id}
                    className="text-xs font-bold text-danger hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {sedangHapus === pelanggan.id ? "Hapus..." : "Hapus"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
