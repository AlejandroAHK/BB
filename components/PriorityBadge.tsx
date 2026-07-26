import type { Priority } from "@/types";

const styles: Record<Priority, string> = {
  Low: "bg-ink-100 text-ink-600",
  Normal: "bg-signal-100 text-signal-700",
  High: "bg-orange-100 text-orange-700",
  Urgent: "bg-red-100 text-red-700",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${styles[priority]}`}
    >
      {priority}
    </span>
  );
}
