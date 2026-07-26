import { AlertTriangle, Clock3, MoreHorizontal, UserRound } from "lucide-react";
import { IndustryBadge } from "@/components/IndustryBadge";
import { PriorityBadge } from "@/components/PriorityBadge";
import type { TaskCard as TaskCardType } from "@/types";

export function TaskCard({ task }: { task: TaskCardType }) {
  return (
    <article className="group rounded-xl border border-ink-200 bg-white p-4 shadow-sm hover:-translate-y-0.5 hover:border-ink-300 hover:shadow-card">
      <div className="flex items-start justify-between gap-2">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.09em] text-ink-400">
          {task.id}
        </span>
        <button
          type="button"
          className="-mr-1 -mt-1 grid h-7 w-7 place-items-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-700"
          aria-label={`Task menu for ${task.customerName}`}
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
      <h3 className="mt-2 text-sm font-bold leading-5 text-ink-900">
        {task.customerName}
      </h3>
      <p className="mt-1.5 text-sm leading-5 text-ink-500">{task.summary}</p>

      {task.missingFields.length > 0 ? (
        <div className="mt-3 rounded-lg border border-amber-100 bg-amber-50 px-3 py-2">
          <div className="flex gap-2 text-xs font-semibold text-amber-700">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Missing: {task.missingFields.join(", ")}
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-1.5">
        <IndustryBadge industry={task.industry} />
        <PriorityBadge priority={task.priority} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-ink-100 pt-3">
        <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
          <UserRound className="h-3.5 w-3.5" />
          {task.assignee}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-ink-400">
          <Clock3 className="h-3.5 w-3.5" />
          {task.dueLabel}
        </div>
      </div>
    </article>
  );
}
