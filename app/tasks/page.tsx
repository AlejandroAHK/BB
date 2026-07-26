import { Plus, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { TaskCard } from "@/components/TaskCard";
import { taskCards } from "@/data/demoData";
import type { RequestStatus } from "@/types";

export const metadata = { title: "Task Board" };

const columns: {
  status: RequestStatus;
  label: string;
  color: string;
}[] = [
  { status: "New", label: "New", color: "bg-ink-400" },
  { status: "Missing Info", label: "Missing Info", color: "bg-amber-500" },
  {
    status: "Ready for Review",
    label: "Ready for Review",
    color: "bg-violet-500",
  },
  { status: "Approved", label: "Approved", color: "bg-signal-500" },
  { status: "Completed", label: "Completed", color: "bg-emerald-500" },
];

export default function TasksPage() {
  return (
    <AppShell
      eyebrow="Operational work"
      title="Task board"
      description="Track every AI-prepared request from intake to completion."
      actions={
        <div className="flex gap-2">
          <button type="button" className="btn-secondary">
            <SlidersHorizontal className="h-4 w-4" />
            Filter
          </button>
          <Link href="/process" className="btn-primary">
            <Plus className="h-4 w-4" />
            New task
          </Link>
        </div>
      }
    >
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-ink-500">
        <span className="font-semibold text-ink-700">7 active demo tasks</span>
        <span>·</span>
        <span>Drag-and-drop is represented visually in this sales demo</span>
      </div>
      <div className="overflow-x-auto pb-4 scrollbar-thin">
        <div className="grid min-w-[1380px] grid-cols-5 gap-4">
          {columns.map((column) => {
            const tasks = taskCards.filter(
              (task) => task.status === column.status,
            );
            return (
              <section
                key={column.status}
                className="rounded-xl border border-ink-200 bg-ink-100/60 p-3"
              >
                <div className="mb-3 flex items-center justify-between px-1 py-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${column.color}`}
                    />
                    <h2 className="text-xs font-bold uppercase tracking-[0.06em] text-ink-700">
                      {column.label}
                    </h2>
                  </div>
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-white px-1.5 font-mono text-[10px] font-bold text-ink-500 shadow-sm">
                    {tasks.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                  {tasks.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-ink-300 bg-white/50 px-4 py-8 text-center text-xs text-ink-400">
                      No tasks in this stage
                    </div>
                  ) : null}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
