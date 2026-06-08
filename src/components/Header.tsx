"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-peach_glow-600 bg-beige-900/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-atomic_tangerine-500">
          <span className="text-xl">🇳🇮</span>
          <span className="text-lg tracking-tight">NicaPack</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === "/"
                ? "bg-atomic_tangerine-500 text-white"
                : "text-steel_azure-500 hover:bg-peach_glow-800"
            )}
          >
            Home
          </Link>
          <Link
            href="/generator"
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              pathname === "/generator"
                ? "bg-atomic_tangerine-500 text-white"
                : "text-steel_azure-500 hover:bg-peach_glow-800"
            )}
          >
            Pack
          </Link>
        </nav>
      </div>
    </header>
  );
}
