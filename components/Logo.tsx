import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="AI Order Desk home"
      className="inline-flex items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-signal-500"
    >
      <span className="relative grid h-9 w-9 shrink-0 grid-cols-2 gap-[3px] rounded-lg bg-ink-950 p-[7px] shadow-sm">
        <span className="rounded-[2px] bg-white" />
        <span className="rounded-[2px] bg-signal-500" />
        <span className="rounded-[2px] bg-signal-500" />
        <span className="rounded-[2px] bg-white" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block text-sm font-bold tracking-[-0.02em] text-ink-950">
            AI Order Desk
          </span>
          <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-ink-500">
            Operations workspace
          </span>
        </span>
      )}
    </Link>
  );
}
