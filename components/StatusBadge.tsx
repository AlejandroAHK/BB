import type { RequestStatus } from "@/types";

const styles: Record<RequestStatus, string> = {
  New: "border-ink-200 bg-ink-50 text-ink-700",
  Processing: "border-signal-100 bg-signal-50 text-signal-700",
  "Missing Info": "border-amber-100 bg-amber-50 text-amber-700",
  "Ready for Review": "border-violet-100 bg-violet-50 text-violet-700",
  Approved: "border-mint-100 bg-mint-50 text-mint-700",
  Completed: "border-emerald-100 bg-emerald-50 text-emerald-700",
};

export function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
