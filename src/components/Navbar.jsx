import Link from "next/link";
import { ambilUserSesi } from "@/lib/auth";
import TombolLogout from "./TombolLogout";
import ThemeToggle from "./ThemeToggle";

export default async function Navbar() {
  const sesi = await ambilUserSesi();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/85 backdrop-blur transition-colors">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 py-4">
        <Link
          href={sesi ? "/dashboard" : "/"}
          className="flex items-center gap-1.5 sm:gap-2 font-[family-name:var(--font-display)] text-base font-semibold"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs text-white">
            ⚡
          </span>
          <span className="text-foreground tracking-tight">Voltase</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2.5 text-xs sm:text-sm">
          {sesi ? (
            <>
              <Link
                href="/dashboard"
                className="rounded-md px-2 sm:px-3 py-1.5 text-muted transition hover:bg-surface hover:text-foreground"
              >
                Menu Utama
              </Link>
              <Link
                href="/daftar"
                className="rounded-md px-2 sm:px-3 py-1.5 text-muted transition hover:bg-surface hover:text-foreground"
              >
                Daftar
              </Link>
              <TombolLogout />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-md px-2 sm:px-3 py-1.5 text-muted transition hover:bg-surface hover:text-foreground"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="rounded-md bg-accent px-2.5 sm:px-3.5 py-1.5 font-medium text-white transition hover:brightness-110 shadow-sm"
              >
                Daftar
              </Link>
            </>
          )}
          <div className="pl-1 sm:pl-2">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
