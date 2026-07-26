"use client";

import {
  Bot,
  Building2,
  Check,
  Factory,
  Mail,
  Save,
  Settings2,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useState } from "react";
import type { IndustryType } from "@/types";

const manufacturingFields = [
  "Customer / company name",
  "Contact person",
  "Product or part name",
  "Article number / SKU",
  "Quantity",
  "Requested delivery date",
  "Technical requirements",
];

const logisticsFields = [
  "Customer / company name",
  "Contact person",
  "Pickup address",
  "Delivery address",
  "Pickup date and time",
  "Delivery deadline",
  "Number of pallets",
  "Weight",
];

export function SettingsWorkspace() {
  const [industry, setIndustry] =
    useState<IndustryType>("Manufacturing");
  const [saved, setSaved] = useState(false);

  function saveSettings() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="panel h-fit p-2">
        <nav className="space-y-1" aria-label="Settings sections">
          {[
            { label: "Company profile", icon: Building2, active: true },
            { label: "Industry mode", icon: Factory },
            { label: "Email templates", icon: Mail },
            { label: "AI processing rules", icon: Bot },
            { label: "Required fields", icon: Settings2 },
            { label: "Trust & safety", icon: ShieldCheck },
          ].map(({ label, icon: Icon, active }) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replaceAll(" ", "-").replace("&", "and")}`}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold ${
                active
                  ? "bg-signal-50 text-signal-700"
                  : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={1.8} />
              {label}
            </a>
          ))}
        </nav>
      </aside>

      <div className="space-y-6">
        <section id="company-profile" className="panel scroll-mt-6">
          <div className="border-b border-ink-200 px-5 py-4">
            <h2 className="text-sm font-bold text-ink-900">Company profile</h2>
            <p className="mt-0.5 text-xs text-ink-500">
              Details used in generated customer replies.
            </p>
          </div>
          <div className="grid gap-5 p-5 md:grid-cols-2">
            <label>
              <span className="field-label">Company name</span>
              <input
                className="field-control"
                defaultValue="Nordic Operations AB"
              />
            </label>
            <label>
              <span className="field-label">Support email</span>
              <input
                className="field-control"
                type="email"
                defaultValue="orderdesk@nordic-ops.example"
              />
            </label>
            <label>
              <span className="field-label">Reply signature name</span>
              <input className="field-control" defaultValue="Order Desk Team" />
            </label>
            <label>
              <span className="field-label">Default language</span>
              <select className="field-control" defaultValue="English">
                <option>English</option>
                <option>Swedish</option>
                <option>German</option>
              </select>
            </label>
          </div>
        </section>

        <section id="industry-mode" className="panel scroll-mt-6">
          <div className="border-b border-ink-200 px-5 py-4">
            <h2 className="text-sm font-bold text-ink-900">
              Default industry mode
            </h2>
            <p className="mt-0.5 text-xs text-ink-500">
              The first extraction template shown to employees.
            </p>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-2">
            {[
              {
                value: "Manufacturing" as const,
                icon: Factory,
                text: "Orders, RFQs, parts and delivery requests",
              },
              {
                value: "Logistics" as const,
                icon: Truck,
                text: "Transport bookings, shipments and PODs",
              },
            ].map(({ value, icon: Icon, text }) => (
              <button
                type="button"
                key={value}
                onClick={() => setIndustry(value)}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left ${
                  industry === value
                    ? "border-signal-600 bg-signal-50 ring-1 ring-signal-600"
                    : "border-ink-200 hover:border-ink-300 hover:bg-ink-50"
                }`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                    industry === value
                      ? "bg-signal-600 text-white"
                      : "bg-ink-100 text-ink-600"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span>
                  <span className="flex items-center gap-2 text-sm font-bold text-ink-900">
                    {value}
                    {industry === value ? (
                      <Check className="h-4 w-4 text-signal-700" />
                    ) : null}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-ink-500">
                    {text}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="email-templates" className="panel scroll-mt-6">
          <div className="border-b border-ink-200 px-5 py-4">
            <h2 className="text-sm font-bold text-ink-900">Email templates</h2>
            <p className="mt-0.5 text-xs text-ink-500">
              Base templates used when preparing editable replies.
            </p>
          </div>
          <div className="divide-y divide-ink-100">
            {[
              ["Request received", "Used when all required details are present"],
              ["Missing information", "Lists the fields needed from the customer"],
              ["Delivery confirmation", "Confirms a planned manufacturing delivery"],
              ["Transport booking", "Acknowledges a complete transport request"],
            ].map(([title, text], index) => (
              <div
                key={title}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink-100 text-ink-600">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-800">{title}</p>
                    <p className="mt-0.5 text-xs text-ink-500">{text}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ${
                      index < 2
                        ? "bg-mint-50 text-mint-700"
                        : "bg-ink-100 text-ink-500"
                    }`}
                  >
                    {index < 2 ? "Active" : "Draft"}
                  </span>
                  <button type="button" className="btn-quiet min-h-8 text-xs">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="ai-processing-rules" className="panel scroll-mt-6">
          <div className="border-b border-ink-200 px-5 py-4">
            <h2 className="text-sm font-bold text-ink-900">
              AI processing rules
            </h2>
            <p className="mt-0.5 text-xs text-ink-500">
              Demo controls showing how future automation can be governed.
            </p>
          </div>
          <div className="divide-y divide-ink-100 px-5">
            {[
              ["Always require human approval", "AI can prepare, but never send external messages automatically", true],
              ["Flag low-confidence fields", "Highlight extraction results below 80% confidence", true],
              ["Prioritize urgent language", "Mark ASAP and production-critical requests as urgent", true],
              ["Auto-create tasks after approval", "Create a board card when an employee approves a request", false],
            ].map(([title, text, enabled]) => (
              <label
                key={String(title)}
                className="flex cursor-pointer items-center justify-between gap-5 py-4"
              >
                <span>
                  <span className="block text-sm font-bold text-ink-800">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-5 text-ink-500">
                    {text}
                  </span>
                </span>
                <span className="relative shrink-0">
                  <input
                    type="checkbox"
                    className="peer sr-only"
                    defaultChecked={Boolean(enabled)}
                  />
                  <span className="block h-6 w-11 rounded-full bg-ink-200 peer-checked:bg-signal-600 peer-focus:ring-2 peer-focus:ring-signal-100" />
                  <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
                </span>
              </label>
            ))}
          </div>
        </section>

        <section id="required-fields" className="panel scroll-mt-6">
          <div className="border-b border-ink-200 px-5 py-4">
            <h2 className="text-sm font-bold text-ink-900">Required fields</h2>
            <p className="mt-0.5 text-xs text-ink-500">
              Missing required fields trigger a warning and suggested follow-up.
            </p>
          </div>
          <div className="grid gap-8 p-5 md:grid-cols-2">
            {[
              {
                title: "Manufacturing",
                icon: Factory,
                fields: manufacturingFields,
              },
              {
                title: "Logistics",
                icon: Truck,
                fields: logisticsFields,
              },
            ].map(({ title, icon: Icon, fields }) => (
              <div key={title}>
                <div className="mb-4 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-signal-700" />
                  <h3 className="text-sm font-bold text-ink-900">{title}</h3>
                </div>
                <div className="space-y-2">
                  {fields.map((field) => (
                    <label
                      key={field}
                      className="flex cursor-pointer items-center gap-3 rounded-lg border border-ink-100 bg-ink-50 px-3 py-2.5 text-sm font-medium text-ink-700"
                    >
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 rounded border-ink-300 text-signal-600 focus:ring-signal-500"
                      />
                      {field}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="trust-and-safety"
          className="rounded-xl border border-signal-100 bg-signal-50 p-5 scroll-mt-6"
        >
          <div className="flex gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-signal-700" />
            <div>
              <h2 className="text-sm font-bold text-ink-900">
                Trust and safety defaults
              </h2>
              <p className="mt-1 text-xs leading-5 text-ink-500">
                This demo does not send email, store files or call an external
                AI service. Production controls will be configured during
                implementation.
              </p>
            </div>
          </div>
        </section>

        <div className="sticky bottom-20 flex items-center justify-end gap-3 rounded-xl border border-ink-200 bg-white/95 p-3 shadow-lift backdrop-blur lg:bottom-4">
          {saved ? (
            <span className="mr-auto flex items-center gap-2 pl-2 text-xs font-bold text-mint-700">
              <Check className="h-4 w-4" />
              Demo settings saved
            </span>
          ) : (
            <span className="mr-auto hidden pl-2 text-xs text-ink-400 sm:block">
              Changes are local to this demo session
            </span>
          )}
          <button type="button" className="btn-secondary">
            Reset
          </button>
          <button type="button" onClick={saveSettings} className="btn-primary">
            <Save className="h-4 w-4" />
            Save settings
          </button>
        </div>
      </div>
    </div>
  );
}
