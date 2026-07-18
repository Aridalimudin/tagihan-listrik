"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function TombolLogout() {
  const router = useRouter();
  const [sedangProses, setSedangProses] = useState(false);

  async function tanganiLogout() {
    setSedangProses(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.location.href = "/";
    } catch (e) {
      setSedangProses(false);
    }
  }

  return (
    <button
      onClick={tanganiLogout}
      disabled={sedangProses}
      className="rounded-md px-2 sm:px-3 py-1.5 text-muted transition hover:bg-surface hover:text-danger disabled:opacity-60 cursor-pointer"
    >
      {sedangProses ? "Keluar..." : "Keluar"}
    </button>
  );
}
