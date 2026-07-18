"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [tema, setTema] = useState("light");

  useEffect(() => {
    // Jalankan di client side
    const temaSekarang = document.documentElement.classList.contains("dark") ? "dark" : "light";
    setTema(temaSekarang);
  }, []);

  function alihkanTema() {
    const temaBaru = tema === "light" ? "dark" : "light";
    setTema(temaBaru);

    if (temaBaru === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }

  return (
    <button
      onClick={alihkanTema}
      aria-label="Toggle Theme"
      className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-foreground shadow-sm transition-all duration-300 hover:scale-105 hover:border-accent/40 active:scale-95 cursor-pointer"
    >
      {/* Sun Icon */}
      <svg
        className={`absolute h-5 w-5 transition-all duration-500 ${
          tema === "dark" ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100 text-amber-500"
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
        />
      </svg>

      {/* Moon Icon */}
      <svg
        className={`absolute h-5 w-5 transition-all duration-500 ${
          tema === "light" ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100 text-indigo-400"
        }`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    </button>
  );
}
