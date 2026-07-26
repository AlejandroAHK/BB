import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Factory,
  FileCheck2,
  FileInput,
  Gauge,
  MailCheck,
  MessageSquareText,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Truck,
  UserCheck,
  Workflow,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { IndustryBadge } from "@/components/IndustryBadge";
import { LandingMobileNav } from "@/components/LandingMobileNav";
import { Logo } from "@/components/Logo";
import { PricingCard } from "@/components/PricingCard";

const benefits = [
  {
    icon: FileInput,
    title: "Reduce manual data entry",
    text: "Turn unstructured email and document text into clear operational fields.",
  },
  {
    icon: Zap,
    title: "Process requests faster",
    text: "Prepare the next step in seconds instead of copying between systems.",
  },
  {
    icon: SearchCheck,
    title: "Detect missing information",
    text: "Catch incomplete orders and bookings before they create delays.",
  },
  {
    icon: MessageSquareText,
    title: "Generate professional replies",
    text: "Give employees a polished, editable draft for every request.",
  },
  {
    icon: UserCheck,
    title: "Keep humans in control",
    text: "AI prepares the work. Your team reviews, edits and approves it.",
  },
  {
    icon: Clock3,
    title: "Save office hours weekly",
    text: "Let coordinators focus on customers, exceptions and decisions.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Receive",
    text: "Paste an incoming customer email or document.",
    icon: MailCheck,
  },
  {
    number: "02",
    title: "Understand",
    text: "AI classifies the request and extracts structured data.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Review",
    text: "Missing fields and a suggested reply are shown clearly.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Approve",
    text: "An employee approves before a task is created.",
    icon: CheckCircle2,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 border-b border-ink-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-ink-600 lg:flex">
            <a href="#problem" className="hover:text-ink-950">
              Problem
            </a>
            <a href="#how-it-works" className="hover:text-ink-950">
              How it works
            </a>
            <a href="#use-cases" className="hover:text-ink-950">
              Use cases
            </a>
            <a href="#pricing" className="hover:text-ink-950">
              Pricing
            </a>
            <a href="#trust" className="hover:text-ink-950">
              Trust
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/dashboard"
              className="btn-secondary hidden min-h-10 px-3.5 sm:inline-flex"
            >
              View Demo
            </Link>
            <Link href="/process" className="btn-primary min-h-10 px-3.5">
              Process a Request
              <ArrowRight className="h-4 w-4" />
            </Link>
            <LandingMobileNav />
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-ink-200 bg-ink-50">
          <div className="technical-grid absolute inset-0 opacity-60" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8 lg:py-28">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs font-bold text-ink-700 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-mint-700" />
                Built for real operational workflows
              </div>
              <h1 className="max-w-3xl text-[44px] font-bold leading-[1.02] tracking-[-0.055em] text-ink-950 sm:text-6xl lg:text-[68px]">
                AI Order Desk for{" "}
                <span className="text-signal-600">Manufacturing</span>{" "}
                &amp;
                Logistics Teams
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-ink-600">
                Automate repetitive email and document handling so your team
                spends less time copying data and more time serving customers.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/dashboard" className="btn-primary px-5 py-3">
                  View Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/process" className="btn-secondary px-5 py-3">
                  <Sparkles className="h-4 w-4 text-signal-700" />
                  Process Sample Request
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-ink-500">
                {[
                  "No automatic sending",
                  "Human approval required",
                  "Fully editable output",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-mint-700" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-[24px] bg-signal-100/50 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-lift">
                <div className="flex items-center justify-between border-b border-ink-200 bg-ink-950 px-5 py-4 text-white">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-signal-600">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-bold">Request intelligence</p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-300">
                        Mock AI result · 94% confidence
                      </p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-mint-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Ready for review
                  </span>
                </div>

                <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                  <div className="border-b border-ink-200 bg-ink-50 p-5 md:border-b-0 md:border-r">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-400">
                      Incoming email
                    </p>
                    <div className="mt-4 space-y-3 text-xs leading-5 text-ink-600">
                      <p className="font-bold text-ink-900">
                        Transport booking Karlskoga → Stockholm
                      </p>
                      <p>
                        Hi, we need to transport 4 pallets, total 850 kg, from
                        Karlskoga to our Stockholm terminal…
                      </p>
                      <p>
                        Pickup: 28 July, 09:00–11:00
                        <br />
                        Deliver before: 29 July, 14:00
                      </p>
                    </div>
                    <div className="mt-5 flex items-center gap-2 border-t border-ink-200 pt-4">
                      <div className="grid h-7 w-7 place-items-center rounded-full bg-ink-200 text-[9px] font-bold text-ink-700">
                        ME
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-ink-800">
                          Marcus Ek
                        </p>
                        <p className="text-[9px] text-ink-400">
                          Nordic Steel Logistics
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-ink-400">
                        Extracted data
                      </p>
                      <IndustryBadge industry="Logistics" />
                    </div>
                    <dl className="mt-4 divide-y divide-ink-100">
                      {[
                        ["Route", "Karlskoga → Stockholm"],
                        ["Shipment", "4 pallets · 850 kg"],
                        ["Pickup", "28 Jul · 09:00–11:00"],
                        ["Deadline", "29 Jul · before 14:00"],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-3 py-2.5"
                        >
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-400">
                            {label}
                          </dt>
                          <dd className="text-right text-xs font-bold text-ink-800">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-4 rounded-lg border border-amber-100 bg-amber-50 p-3">
                      <p className="flex items-center gap-2 text-xs font-bold text-amber-700">
                        <SearchCheck className="h-4 w-4" />
                        1 missing field detected
                      </p>
                      <p className="mt-1.5 pl-6 text-[10px] text-ink-600">
                        Delivery contact and phone number
                      </p>
                    </div>
                    <button
                      type="button"
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-signal-600 px-3 py-2.5 text-xs font-bold text-white"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Review &amp; approve
                    </button>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-xl border border-ink-200 bg-white px-4 py-3 shadow-card sm:flex">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-mint-50 text-mint-700">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-400">
                    Estimated time saved
                  </p>
                  <p className="text-sm font-bold text-ink-900">
                    16 minutes on this request
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-ink-200 bg-white py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center md:flex-row md:text-left lg:px-8">
            <p className="max-w-sm text-sm font-semibold text-ink-500">
              One focused workflow for the repetitive work between inbox and
              operations.
            </p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-mono text-[10px] font-bold uppercase tracking-[0.11em] text-ink-400">
              <span className="flex items-center gap-2">
                <Factory className="h-4 w-4" /> Manufacturing orders
              </span>
              <span className="flex items-center gap-2">
                <Truck className="h-4 w-4" /> Transport bookings
              </span>
              <span className="flex items-center gap-2">
                <FileCheck2 className="h-4 w-4" /> Document requests
              </span>
            </div>
          </div>
        </section>

        <section id="problem" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-700">
                  The problem
                </p>
                <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-ink-950 md:text-5xl">
                  Your best people should not be human copy-and-paste machines.
                </h2>
                <p className="mt-6 max-w-xl text-base leading-7 text-ink-500">
                  Customer requests arrive in different formats, with different
                  levels of detail. Office teams spend hours reading, copying,
                  checking and writing the same replies.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["01", "Unstructured inbox", "Orders and bookings arrive as free text, PDFs and forwarded email chains."],
                  ["02", "Manual re-entry", "Coordinators copy the same details into task lists and internal systems."],
                  ["03", "Missing details", "Incomplete requests cause extra emails, delays and avoidable mistakes."],
                  ["04", "Slow response", "Customers wait while employees assemble routine acknowledgements."],
                ].map(([number, title, text]) => (
                  <article
                    key={number}
                    className="rounded-xl border border-ink-200 bg-ink-50 p-6"
                  >
                    <span className="font-mono text-[10px] font-bold text-signal-700">
                      {number}
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink-900">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-500">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="border-y border-ink-200 bg-ink-950 py-24 text-white"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-500">
                  How it works
                </p>
                <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-[-0.045em] md:text-5xl">
                  From request to action, with a human decision in the loop.
                </h2>
              </div>
              <Link
                href="/process"
                className="inline-flex items-center gap-2 text-sm font-bold text-signal-500 hover:text-white"
              >
                Try the workflow
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
              {processSteps.map(({ number, title, text, icon: Icon }, index) => (
                <article key={number} className="relative bg-ink-950 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-signal-500">
                      {number}
                    </span>
                    <Icon className="h-5 w-5 text-ink-300" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-12 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-300">{text}</p>
                  {index < processSteps.length - 1 ? (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-6 w-6 rounded-full bg-signal-600 p-1 text-white md:block" />
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="bg-ink-50 py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-700">
                Industry workflows
              </p>
              <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-[-0.045em] text-ink-950 md:text-5xl">
                Built around the work your team already does.
              </h2>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {[
                {
                  icon: Factory,
                  title: "Manufacturing",
                  text: "Turn customer orders and RFQs into consistent, reviewable data.",
                  accent: "signal",
                  items: [
                    "Purchase orders and order confirmations",
                    "Requests for quote for custom parts",
                    "Article number and quantity checks",
                    "Technical requirement extraction",
                    "Delivery date confirmations",
                  ],
                },
                {
                  icon: Truck,
                  title: "Logistics",
                  text: "Structure transport requests before they reach dispatch.",
                  accent: "mint",
                  items: [
                    "Transport booking requests",
                    "Pickup and delivery details",
                    "Pallet, weight and dimension extraction",
                    "Missing contact and time detection",
                    "Proof of delivery requests",
                  ],
                },
              ].map(({ icon: Icon, title, text, accent, items }) => (
                <article
                  key={title}
                  className="overflow-hidden rounded-xl border border-ink-200 bg-white shadow-card"
                >
                  <div className="border-b border-ink-200 p-7">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-xl ${
                        accent === "signal"
                          ? "bg-signal-50 text-signal-700"
                          : "bg-mint-50 text-mint-700"
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-6 text-2xl font-bold tracking-[-0.03em] text-ink-950">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-500">{text}</p>
                  </div>
                  <ul className="space-y-3 p-7">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm font-semibold text-ink-700"
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            accent === "signal"
                              ? "text-signal-700"
                              : "text-mint-700"
                          }`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-700">
                  Business impact
                </p>
                <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-ink-950 md:text-5xl">
                  Less administration. Faster service.
                </h2>
                <p className="mt-5 text-base leading-7 text-ink-500">
                  A focused operational layer that makes repetitive request
                  handling faster, clearer and easier to control.
                </p>
              </div>
              <div className="grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-3">
                {benefits.map(({ icon: Icon, title, text }) => (
                  <article key={title} className="bg-white p-6">
                    <Icon className="h-5 w-5 text-signal-700" strokeWidth={1.8} />
                    <h3 className="mt-7 text-base font-bold text-ink-900">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-500">{text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="border-y border-ink-200 bg-ink-50 py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-700">
                Commercial model
              </p>
              <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-ink-950 md:text-5xl">
                Start with one valuable workflow.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ink-500">
                Validate the workflow with your team, then connect it to the
                systems and rules that matter.
              </p>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              <PricingCard
                name="Pilot"
                price="35,000 SEK"
                description="A focused pilot for one repetitive request workflow."
                items={[
                  "Workflow discovery",
                  "Branded demo configuration",
                  "Team validation session",
                ]}
              />
              <PricingCard
                name="Implementation"
                price="120–180k SEK"
                description="Production implementation shaped around your process."
                items={[
                  "System integration",
                  "Business rules and validation",
                  "User onboarding",
                ]}
                featured
              />
              <PricingCard
                name="Monthly support"
                price="8–20k SEK/mo"
                description="Ongoing improvement, monitoring and operational support."
                items={[
                  "Workflow improvements",
                  "Prompt and rule tuning",
                  "Priority support",
                ]}
              />
            </div>
          </div>
        </section>

        <section id="trust" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="overflow-hidden rounded-2xl bg-ink-950 text-white">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
                <div className="relative overflow-hidden border-b border-white/10 p-8 md:p-12 lg:border-b-0 lg:border-r">
                  <div className="dot-grid absolute inset-0 opacity-20" />
                  <div className="relative">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-signal-600">
                      <ShieldCheck className="h-6 w-6" />
                    </span>
                    <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-500">
                      Trust by design
                    </p>
                    <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] md:text-5xl">
                      AI prepares.
                      <br />
                      Your team approves.
                    </h2>
                    <p className="mt-5 max-w-lg text-sm leading-7 text-ink-300">
                      The product is designed as a decision-support tool for
                      repetitive office workflows—not an autonomous black box.
                    </p>
                  </div>
                </div>
                <div className="grid gap-px bg-white/10 sm:grid-cols-2">
                  {[
                    {
                      icon: UserCheck,
                      title: "Human approval before sending",
                      text: "Nothing leaves the system until an employee approves it.",
                    },
                    {
                      icon: MessageSquareText,
                      title: "Every suggestion is editable",
                      text: "Your team can correct, improve or replace every AI draft.",
                    },
                    {
                      icon: Workflow,
                      title: "Built for repetitive workflows",
                      text: "Focused on defined operational tasks with clear next steps.",
                    },
                    {
                      icon: Gauge,
                      title: "Confidence stays visible",
                      text: "Employees can see when extracted data needs extra attention.",
                    },
                  ].map(({ icon: Icon, title, text }) => (
                    <article key={title} className="bg-ink-950 p-7">
                      <Icon className="h-5 w-5 text-signal-500" />
                      <h3 className="mt-8 text-base font-bold">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-ink-300">
                        {text}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-ink-200 bg-signal-600 py-20 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-signal-100">
                See the workflow in action
              </p>
              <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-[-0.045em] md:text-5xl">
                Turn one incoming request into an approved task.
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-signal-700 shadow-lg hover:bg-ink-50"
            >
              Process Sample Request
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Logo />
          <p className="text-xs text-ink-400">
            Demo product · Mock AI · No automatic email sending
          </p>
          <div className="flex items-center gap-5 text-xs font-semibold text-ink-500">
            <Link href="/dashboard" className="hover:text-ink-900">
              Dashboard
            </Link>
            <Link href="/process" className="hover:text-ink-900">
              Demo
            </Link>
            <span>Stockholm, Sweden</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
