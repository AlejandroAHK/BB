"use client";

import {
  Inbox,
  LayoutDashboard,
  ListChecks,
  Settings,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";

const navigation = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/requests", label: "Requests", icon: Inbox, count: 7 },
  { href: "/process", label: "Process", icon: Sparkles },
  { href: "/tasks", label: "Task board", icon: ListChecks },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-ink-800 bg-ink-950 text-white lg:flex lg:flex-col">
        <div className="border-b border-white/10 px-6 py-5">
          <div className="[&_span:last-child_span:first-child]:text-white [&_span:last-child_span:last-child]:text-ink-300">
            <Logo />
          </div>
        </div>

        <div className="px-4 pt-6">
          <div className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-300">
            Workspace
          </div>
          <nav className="space-y-1" aria-label="Main navigation">
            {navigation.map(({ href, label, icon: Icon, count }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-white text-ink-950 shadow-sm"
                      : "text-ink-200 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-[18px] w-[18px] ${active ? "text-signal-600" : "text-ink-300"}`}
                    strokeWidth={1.8}
                  />
                  <span>{label}</span>
                  {count ? (
                    <span
                      className={`ml-auto rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        active
                          ? "bg-signal-100 text-signal-700"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      {count}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Demo workspace
            </div>
            <p className="text-xs leading-5 text-ink-300">
              Mock AI is active. No emails are sent and no data leaves this demo.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-3 px-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-signal-600 text-xs font-bold">
              SL
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-white">
                Sara Lind
              </div>
              <div className="truncate text-xs text-ink-300">
                Order coordinator
              </div>
            </div>
          </div>
        </div>
      </aside>

      <nav
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-ink-200 bg-white/95 px-2 py-2 shadow-[0_-8px_24px_rgba(9,19,35,0.08)] backdrop-blur lg:hidden"
        aria-label="Mobile navigation"
      >
        {navigation.slice(0, 4).map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex min-w-16 flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-semibold ${
                active ? "text-signal-700" : "text-ink-500"
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
