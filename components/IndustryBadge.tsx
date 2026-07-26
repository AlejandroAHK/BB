import { Factory, Truck } from "lucide-react";
import type { IndustryType } from "@/types";

export function IndustryBadge({ industry }: { industry: IndustryType }) {
  const Icon = industry === "Manufacturing" ? Factory : Truck;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1 text-xs font-semibold ${
        industry === "Manufacturing"
          ? "border-signal-100 bg-signal-50 text-signal-700"
          : "border-mint-100 bg-mint-50 text-mint-700"
      }`}
    >
      <Icon className="h-3 w-3" strokeWidth={2} />
      {industry}
    </span>
  );
}
