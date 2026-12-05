"use client";

import { usePathname } from "next/navigation";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/offensive-security": "Offensive Security",
  "/ctf-arena": "CTF Arena",
  "/linux-lab": "Linux Lab",
  "/learning-centre": "Learning Centre",
  "/settings": "Settings",
};

export default function Topbar() {
  const pathname = usePathname();

  const title =
    pageTitles[pathname] ||
    (pathname.startsWith("/offensive-security/")
      ? "Offensive Security"
      : "PROBEFORGE Workspace");

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#080D1B]/95 px-5 backdrop-blur-xl md:px-8">
      <div>
        <p className="text-xs text-slate-500">
          PROBEFORGE / Workspace
        </p>
        <h2 className="mt-1 text-lg font-semibold text-white">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1.5 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-emerald-400">
            Local Environment
          </span>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-semibold text-blue-400">
          P
        </div>
      </div>
    </header>
  );
}