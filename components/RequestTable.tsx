"use client";

import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { IndustryBadge } from "@/components/IndustryBadge";
import { PriorityBadge } from "@/components/PriorityBadge";
import { StatusBadge } from "@/components/StatusBadge";
import type {
  InboxRequest,
  IndustryType,
  Priority,
  RequestStatus,
} from "@/types";

type FilterValue<T extends string> = T | "All";

export function RequestTable({ requests }: { requests: InboxRequest[] }) {
  const [industry, setIndustry] =
    useState<FilterValue<IndustryType>>("All");
  const [status, setStatus] =
    useState<FilterValue<RequestStatus>>("All");
  const [priority, setPriority] = useState<FilterValue<Priority>>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      requests.filter((request) => {
        const text = `${request.customerName} ${request.summary} ${request.id}`.toLowerCase();
        return (
          (industry === "All" || request.industry === industry) &&
          (status === "All" || request.status === status) &&
          (priority === "All" || request.priority === priority) &&
          text.includes(query.toLowerCase())
        );
      }),
    [industry, priority, query, requests, status],
  );

  const hasFilters =
    industry !== "All" ||
    status !== "All" ||
    priority !== "All" ||
    query !== "";

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-ink-200 p-4 xl:flex-row xl:items-center">
        <div className="relative min-w-64 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search customer, request or ID"
            className="field-control pl-9"
            aria-label="Search requests"
          />
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:flex">
          <label className="sr-only" htmlFor="industry-filter">
            Industry
          </label>
          <select
            id="industry-filter"
            className="field-control min-w-36"
            value={industry}
            onChange={(event) =>
              setIndustry(event.target.value as FilterValue<IndustryType>)
            }
          >
            <option value="All">All industries</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Logistics">Logistics</option>
          </select>

          <label className="sr-only" htmlFor="status-filter">
            Status
          </label>
          <select
            id="status-filter"
            className="field-control min-w-40"
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as FilterValue<RequestStatus>)
            }
          >
            <option value="All">All statuses</option>
            <option value="New">New</option>
            <option value="Processing">Processing</option>
            <option value="Missing Info">Missing Info</option>
            <option value="Ready for Review">Ready for Review</option>
            <option value="Approved">Approved</option>
            <option value="Completed">Completed</option>
          </select>

          <label className="sr-only" htmlFor="priority-filter">
            Priority
          </label>
          <select
            id="priority-filter"
            className="field-control min-w-36"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as FilterValue<Priority>)
            }
          >
            <option value="All">All priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Normal">Normal</option>
            <option value="Low">Low</option>
          </select>
        </div>
        {hasFilters ? (
          <button
            type="button"
            className="btn-quiet whitespace-nowrap"
            onClick={() => {
              setIndustry("All");
              setStatus("All");
              setPriority("All");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="flex items-center justify-between border-b border-ink-100 bg-ink-50/70 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-ink-500">
          <Filter className="h-3.5 w-3.5" />
          {filtered.length} of {requests.length} requests
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-500 hover:text-ink-800"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Columns
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1120px] text-left">
          <thead className="bg-white">
            <tr className="border-b border-ink-200 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-500">
              <th className="px-5 py-3.5">Request</th>
              <th className="px-4 py-3.5">Industry</th>
              <th className="px-4 py-3.5">Type</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Received</th>
              <th className="px-4 py-3.5">Assigned to</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((request) => (
              <tr
                key={request.id}
                className="group border-b border-ink-100 last:border-0 hover:bg-signal-50/40"
              >
                <td className="px-5 py-4">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-ink-200 bg-white font-mono text-[10px] font-bold text-ink-500 shadow-sm">
                      {request.customerName
                        .split(" ")
                        .slice(0, 2)
                        .map((word) => word[0])
                        .join("")}
                    </span>
                    <div>
                      <div className="font-semibold text-ink-900">
                        {request.customerName}
                      </div>
                      <div className="mt-0.5 max-w-[300px] truncate text-xs text-ink-500">
                        {request.summary}
                      </div>
                      <div className="mt-1 font-mono text-[10px] text-ink-400">
                        {request.id}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <IndustryBadge industry={request.industry} />
                </td>
                <td className="px-4 py-4 text-sm font-medium text-ink-700">
                  {request.requestType}
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={request.status} />
                </td>
                <td className="px-4 py-4">
                  <PriorityBadge priority={request.priority} />
                </td>
                <td className="px-4 py-4 text-sm text-ink-500">
                  {request.receivedAt}
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2 text-sm font-medium text-ink-700">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-ink-100 text-[10px] font-bold text-ink-700">
                      {request.assignedEmployee === "Unassigned"
                        ? "—"
                        : request.assignedEmployee
                            .split(" ")
                            .map((word) => word[0])
                            .join("")}
                    </span>
                    {request.assignedEmployee}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 ? (
        <div className="px-6 py-16 text-center">
          <p className="font-semibold text-ink-800">No matching requests</p>
          <p className="mt-1 text-sm text-ink-500">
            Try changing or clearing the current filters.
          </p>
        </div>
      ) : null}
    </div>
  );
}
