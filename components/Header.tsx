import { Bell, ChevronDown, Search } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";

interface HeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function Header({
  eyebrow = "Operations workspace",
  title,
  description,
  actions,
}: HeaderProps) {
  return (
    <>
      <div className="flex h-16 items-center justify-between border-b border-ink-200 bg-white px-4 md:px-8">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="hidden items-center gap-2 text-xs text-ink-500 lg:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Mock AI online
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="hidden h-9 w-9 place-items-center rounded-lg text-ink-500 hover:bg-ink-100 md:grid"
            aria-label="Search"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            className="relative grid h-9 w-9 place-items-center rounded-lg text-ink-500 hover:bg-ink-100"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-signal-600 ring-2 ring-white" />
          </button>
          <button
            type="button"
            className="ml-1 hidden items-center gap-2 rounded-lg border border-ink-200 px-2 py-1.5 text-xs font-semibold text-ink-700 hover:bg-ink-50 sm:flex"
          >
            Nordic Ops AB
            <ChevronDown className="h-3.5 w-3.5 text-ink-500" />
          </button>
        </div>
      </div>

      <div className="border-b border-ink-200 bg-white px-4 py-6 md:px-8">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-signal-700">
              {eyebrow}
            </div>
            <h1 className="text-2xl font-bold tracking-[-0.035em] text-ink-950 md:text-[28px]">
              {title}
            </h1>
            {description ? (
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-ink-500">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      </div>
    </>
  );
}
