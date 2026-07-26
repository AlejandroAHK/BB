import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: "blue" | "amber" | "green" | "slate";
}

const tones = {
  blue: "bg-signal-50 text-signal-700",
  amber: "bg-amber-50 text-amber-700",
  green: "bg-mint-50 text-mint-700",
  slate: "bg-ink-100 text-ink-700",
};

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "slate",
}: StatCardProps) {
  return (
    <article className="panel p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-ink-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-[-0.04em] text-ink-950">
            {value}
          </p>
        </div>
        <span className={`grid h-10 w-10 place-items-center rounded-lg ${tones[tone]}`}>
          <Icon className="h-5 w-5" strokeWidth={1.8} />
        </span>
      </div>
      <div className="mt-4 border-t border-ink-100 pt-3 text-xs text-ink-500">
        {detail}
      </div>
    </article>
  );
}
