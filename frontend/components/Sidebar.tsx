"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: "▦",
  },
  {
    name: "Offensive Security",
    href: "/offensive-security",
    icon: "◈",
  },
  {
    name: "CTF Arena",
    href: "/ctf-arena",
    icon: "⚑",
  },
  {
    name: "Linux Lab",
    href: "/linux-lab",
    icon: "⌘",
  },
  {
    name: "Learning Centre",
    href: "/learning-centre",
    icon: "◇",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/10 bg-[#080D1B] px-5 py-6">
      <Link href="/" className="mb-10 block">
        <h1 className="text-2xl font-bold tracking-[0.18em] text-white">
          PROBE<span className="text-blue-500">FORGE</span>
        </h1>
        <p className="mt-1 text-[10px] tracking-[0.25em] text-slate-500">
          AI SECURITY COPILOT
        </p>
      </Link>

      <div className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
        Workspace
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {navigation.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                active
                  ? "border border-blue-500/20 bg-blue-500/10 text-blue-400"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>

              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-400" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 pt-5">
        <Link
          href="/settings"
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
            pathname.startsWith("/settings")
              ? "bg-blue-500/10 text-blue-400"
              : "text-slate-400 hover:bg-white/5 hover:text-white"
          }`}
        >
          <span className="text-lg">⚙</span>
          <span className="font-medium">Settings</span>
        </Link>

        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="text-xs font-semibold text-slate-300">
            PROBEFORGE
          </p>
          <p className="mt-1 text-[10px] text-slate-500">
            Investigate. Test. Validate. Document.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] text-slate-500">
              Development environment
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}