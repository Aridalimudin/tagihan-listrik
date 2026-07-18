"use client";

export default function TombolCetak() {
  return (
    <button
      onClick={() => window.print()}
      className="cursor-pointer rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
    >
      Cetak / Simpan PDF
    </button>
  );
}
