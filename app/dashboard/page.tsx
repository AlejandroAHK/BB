import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Inbox,
  SearchCheck,
  Sparkles,
  TimerReset,
} from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { IndustryBadge } from "@/components/IndustryBadge";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import {
  dashboardStats,
  inboxRequests,
  recentActivity,
} from "@/data/demoData";

export const metadata = { title: "Dashboard" };

const activityStyles = {
  processed: "bg-signal-50 text-signal-700",
  approved: "bg-mint-50 text-mint-700",
  missing: "bg-amber-50 text-amber-700",
  created: "bg-violet-50 text-violet-700",
};

export default function DashboardPage() {
  return (
    <AppShell
      title="Good morning, Sara"
      description="Here’s what needs attention across your order desk today."
      actions={
        <Link href="/process" className="btn-primary">
          <Sparkles className="h-4 w-4" />
          Process new request
        </Link>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Incoming today"
          value={dashboardStats.incoming}
          detail="+12% compared with yesterday"
          icon={Inbox}
          tone="blue"
        />
        <StatCard
          label="Pending review"
          value={dashboardStats.pending}
          detail="3 high-priority requests"
          icon={Clock3}
          tone="amber"
        />
        <StatCard
          label="Processed"
          value={dashboardStats.processed}
          detail="71% of today’s requests"
          icon={CheckCircle2}
          tone="green"
        />
        <StatCard
          label="Missing information"
          value={dashboardStats.missing}
          detail="Replies prepared for approval"
          icon={SearchCheck}
          tone="amber"
        />
        <StatCard
          label="Hours saved"
          value={dashboardStats.hoursSaved}
          detail="Estimated from 17 requests"
          icon={TimerReset}
          tone="blue"
        />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.75fr)]">
        <section className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-ink-200 px-5 py-4">
            <div>
              <h2 className="text-sm font-bold text-ink-900">
                Requests needing attention
              </h2>
              <p className="mt-0.5 text-xs text-ink-500">
                Prioritized by urgency and received time
              </p>
            </div>
            <Link
              href="/requests"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-signal-700 hover:text-signal-600"
            >
              View all
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px]">
              <thead>
                <tr className="border-b border-ink-100 bg-ink-50/70 text-left text-[10px] font-bold uppercase tracking-[0.09em] text-ink-400">
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-4 py-3">Industry</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Received</th>
                </tr>
              </thead>
              <tbody>
                {inboxRequests.slice(0, 5).map((request) => (
                  <tr
                    key={request.id}
                    className="border-b border-ink-100 last:border-0 hover:bg-ink-50"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-ink-900">
                        {request.customerName}
                      </p>
                      <p className="mt-0.5 max-w-[290px] truncate text-xs text-ink-500">
                        {request.summary}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <IndustryBadge industry={request.industry} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge status={request.status} />
                    </td>
                    <td className="px-4 py-4">
                      <PriorityBadge priority={request.priority} />
                    </td>
                    <td className="px-4 py-4 text-xs font-medium text-ink-500">
                      {request.receivedAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <div className="border-b border-ink-200 px-5 py-4">
            <h2 className="text-sm font-bold text-ink-900">Recent activity</h2>
            <p className="mt-0.5 text-xs text-ink-500">
              Live operational audit trail
            </p>
          </div>
          <div className="divide-y divide-ink-100 px-5">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex gap-3 py-4">
                <span
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${activityStyles[activity.type]}`}
                >
                  <span className="h-2 w-2 rounded-full bg-current" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-ink-800">
                    {activity.action}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ink-500">
                    {activity.detail}
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.45fr]">
        <section className="panel p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-sm font-bold text-ink-900">
                Today’s request flow
              </h2>
              <p className="mt-0.5 text-xs text-ink-500">
                From arrival to completed operational task
              </p>
            </div>
            <span className="rounded-full bg-mint-50 px-2.5 py-1 text-xs font-bold text-mint-700">
              71% processed
            </span>
          </div>
          <div className="mt-6 grid grid-cols-5 gap-2">
            {[
              ["Incoming", 24, "bg-ink-400"],
              ["Processing", 4, "bg-signal-500"],
              ["Missing", 3, "bg-amber-500"],
              ["Review", 5, "bg-violet-500"],
              ["Complete", 12, "bg-emerald-500"],
            ].map(([label, value, color]) => (
              <div key={String(label)}>
                <div className="mb-2 flex items-end justify-between gap-1">
                  <span className="hidden text-[10px] font-semibold text-ink-500 sm:block">
                    {label}
                  </span>
                  <span className="font-mono text-xs font-bold text-ink-800">
                    {value}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-ink-100">
                  <div
                    className={`h-full rounded-full ${color}`}
                    style={{ width: `${(Number(value) / 24) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-signal-100 bg-signal-50 p-5">
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-signal-600 text-white">
              <Sparkles className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink-900">Demo insight</p>
              <p className="mt-1 text-xs leading-5 text-ink-500">
                AI prepared 17 requests today. Every external reply still
                requires human approval.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
