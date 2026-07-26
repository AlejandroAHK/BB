"use client";

import {
  ArrowRight,
  CheckCircle2,
  Factory,
  FileText,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { ProcessResultCard } from "@/components/ProcessResultCard";
import { demoSamples } from "@/data/demoData";
import type { IndustryType, ProcessedRequest } from "@/types";

const defaultSample = demoSamples[0];

export function ProcessWorkspace() {
  const [industry, setIndustry] = useState<IndustryType>(
    defaultSample.industry,
  );
  const [sampleId, setSampleId] = useState(defaultSample.id);
  const [message, setMessage] = useState(defaultSample.message);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<ProcessedRequest | null>(null);
  const [error, setError] = useState("");
  const [approved, setApproved] = useState(false);
  const [taskCreated, setTaskCreated] = useState(false);
  const [editing, setEditing] = useState(false);
  const [replyBody, setReplyBody] = useState("");
  const [actionNote, setActionNote] = useState("");

  const samplesForIndustry = demoSamples.filter(
    (sample) => sample.industry === industry,
  );

  function selectIndustry(nextIndustry: IndustryType) {
    setIndustry(nextIndustry);
    const first = demoSamples.find((sample) => sample.industry === nextIndustry);
    if (first) {
      setSampleId(first.id);
      setMessage(first.message);
    }
    resetResult();
  }

  function selectSample(id: string) {
    const sample = demoSamples.find((item) => item.id === id);
    if (!sample) return;
    setSampleId(sample.id);
    setIndustry(sample.industry);
    setMessage(sample.message);
    resetResult();
  }

  function resetResult() {
    setResult(null);
    setError("");
    setApproved(false);
    setTaskCreated(false);
    setEditing(false);
    setActionNote("");
  }

  async function handleProcess() {
    if (message.trim().length < 20) {
      setError("Paste a longer customer message before processing.");
      return;
    }

    setProcessing(true);
    setError("");
    setResult(null);
    setApproved(false);
    setTaskCreated(false);
    setActionNote("");

    try {
      const [response] = await Promise.all([
        fetch("/api/process-request", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ industry, message }),
        }),
        new Promise((resolve) => window.setTimeout(resolve, 900)),
      ]);
      const payload = (await response.json()) as
        | { data: ProcessedRequest }
        | { error: string };

      if (!response.ok || !("data" in payload)) {
        throw new Error("error" in payload ? payload.error : "Processing failed");
      }

      setResult(payload.data);
      setReplyBody(payload.data.suggestedCustomerReply.body);
      window.setTimeout(
        () =>
          document
            .getElementById("process-result")
            ?.scrollIntoView({ behavior: "smooth", block: "start" }),
        80,
      );
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not process this request.",
      );
    } finally {
      setProcessing(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="panel overflow-hidden">
          <div className="border-b border-ink-200 bg-ink-50/60 px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold text-ink-900">
                  Incoming customer request
                </h2>
                <p className="mt-0.5 text-xs text-ink-500">
                  Paste an email or choose a prepared demo scenario.
                </p>
              </div>
              <span className="hidden rounded-full border border-signal-100 bg-signal-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-signal-700 sm:inline-flex">
                Demo mode
              </span>
            </div>
          </div>

          <div className="space-y-5 p-5 md:p-6">
            <div>
              <span className="field-label">1 · Industry mode</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "Manufacturing" as const, icon: Factory },
                  { value: "Logistics" as const, icon: Truck },
                ].map(({ value, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => selectIndustry(value)}
                    className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-bold ${
                      industry === value
                        ? "border-signal-600 bg-signal-50 text-signal-700 ring-1 ring-signal-600"
                        : "border-ink-200 bg-white text-ink-600 hover:border-ink-300 hover:bg-ink-50"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                    {value}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="demo-sample" className="field-label">
                2 · Demo sample
              </label>
              <select
                id="demo-sample"
                value={sampleId}
                onChange={(event) => selectSample(event.target.value)}
                className="field-control"
              >
                {samplesForIndustry.map((sample) => (
                  <option key={sample.id} value={sample.id}>
                    {sample.label} — {sample.hint}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <label htmlFor="incoming-message" className="field-label mb-0">
                  3 · Email or document text
                </label>
                <span className="font-mono text-[10px] text-ink-400">
                  {message.length} characters
                </span>
              </div>
              <textarea
                id="incoming-message"
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  resetResult();
                }}
                className="field-control min-h-[350px] resize-y font-mono text-xs leading-6"
                placeholder="Paste the incoming customer email or document text here..."
              />
            </div>

            {error ? (
              <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                {error}
              </div>
            ) : null}

            {processing ? (
              <div className="overflow-hidden rounded-xl border border-signal-100 bg-signal-50">
                <div className="relative h-1 bg-signal-100">
                  <span className="absolute inset-y-0 left-0 w-1/3 bg-signal-600 animate-progress-sweep" />
                </div>
                <div className="flex items-center gap-3 px-4 py-4">
                  <LoaderCircle className="h-5 w-5 animate-spin text-signal-700" />
                  <div>
                    <p className="text-sm font-bold text-ink-900">
                      Processing request…
                    </p>
                    <p className="mt-0.5 text-xs text-ink-500">
                      Classifying, extracting fields and preparing a reply
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleProcess}
                className="btn-primary w-full py-3"
              >
                <Sparkles className="h-4 w-4" />
                Process with AI
                <ArrowRight className="ml-auto h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl bg-ink-950 p-5 text-white shadow-card">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-signal-500" />
              <h2 className="text-sm font-bold">Human-in-control workflow</h2>
            </div>
            <ol className="mt-5 space-y-4">
              {[
                ["01", "Read", "Incoming text is parsed"],
                ["02", "Structure", "Key fields are extracted"],
                ["03", "Check", "Missing details are flagged"],
                ["04", "Draft", "A professional reply is prepared"],
                ["05", "Approve", "An employee decides the next step"],
              ].map(([number, title, detail], index) => (
                <li key={number} className="flex gap-3">
                  <span className="font-mono text-[10px] font-bold text-signal-500">
                    {number}
                  </span>
                  <div className="flex-1 border-b border-white/10 pb-3 last:border-0">
                    <p className="text-xs font-bold text-white">{title}</p>
                    <p className="mt-0.5 text-xs text-ink-300">{detail}</p>
                  </div>
                  {index < 4 ? (
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-signal-500" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-mint-700" />
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="panel p-5">
            <div className="flex gap-3">
              <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-ink-500" />
              <div>
                <p className="text-sm font-bold text-ink-900">
                  Safe demo environment
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-5 text-ink-500">
                  <li>• Uses deterministic mock AI logic</li>
                  <li>• No email is sent automatically</li>
                  <li>• No external system is connected</li>
                  <li>• Every suggestion remains editable</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="panel flex items-start gap-3 p-5">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-signal-700" />
            <p className="text-xs leading-5 text-ink-500">
              <strong className="text-ink-800">Tip:</strong> start with the
              complete manufacturing order to see the full approve → task flow.
            </p>
          </div>
        </aside>
      </div>

      {actionNote ? (
        <div className="mt-5 rounded-lg border border-signal-100 bg-signal-50 px-4 py-3 text-sm font-semibold text-signal-700">
          {actionNote}
        </div>
      ) : null}

      <div id="process-result" className="scroll-mt-6">
        {result ? (
          <ProcessResultCard
            result={result}
            approved={approved}
            taskCreated={taskCreated}
            editing={editing}
            replyBody={replyBody}
            onApprove={() => {
              setApproved(true);
              setActionNote(
                "Approved by Sara Lind. The reply is ready, but has not been sent.",
              );
            }}
            onEdit={() => {
              setEditing(true);
              setActionNote("Reply opened for editing.");
            }}
            onAskForInfo={() =>
              setActionNote(
                "Missing-information reply prepared. Sending still requires approval.",
              )
            }
            onCreateTask={() => {
              if (!approved) return;
              setTaskCreated(true);
              setActionNote("");
            }}
            onReplyBodyChange={setReplyBody}
            onEditingChange={setEditing}
          />
        ) : null}
      </div>
    </>
  );
}
