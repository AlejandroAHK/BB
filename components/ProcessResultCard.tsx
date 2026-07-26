import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ListChecks,
  MessageSquareMore,
  Pencil,
  Plus,
  Sparkles,
} from "lucide-react";
import { IndustryBadge } from "@/components/IndustryBadge";
import { MissingInfoAlert } from "@/components/MissingInfoAlert";
import { StatusBadge } from "@/components/StatusBadge";
import { SuggestedReplyCard } from "@/components/SuggestedReplyCard";
import type { ProcessedRequest } from "@/types";

const fieldLabels: Record<string, string> = {
  customerCompanyName: "Customer / company",
  contactPerson: "Contact person",
  productOrPartName: "Product / part",
  articleNumber: "Article number / SKU",
  quantity: "Quantity",
  requestedDeliveryDate: "Requested delivery",
  technicalRequirements: "Technical requirements",
  attachedDocumentNames: "Attached documents",
  pickupAddress: "Pickup address",
  deliveryAddress: "Delivery address",
  pickupDateTime: "Pickup date / time",
  deliveryDeadline: "Delivery deadline",
  numberOfPallets: "Pallets",
  weight: "Weight",
  dimensions: "Dimensions",
  goodsDescription: "Goods",
  specialRequirements: "Special requirements",
  urgencyLevel: "Urgency",
};

function displayValue(value: unknown): string {
  if (Array.isArray(value)) return value.length ? value.join(", ") : "Not provided";
  if (value === null || value === "" || value === undefined)
    return "Not provided";
  return String(value);
}

interface ProcessResultCardProps {
  result: ProcessedRequest;
  approved: boolean;
  taskCreated: boolean;
  editing: boolean;
  replyBody: string;
  onApprove: () => void;
  onEdit: () => void;
  onAskForInfo: () => void;
  onCreateTask: () => void;
  onReplyBodyChange: (body: string) => void;
  onEditingChange: (editing: boolean) => void;
}

export function ProcessResultCard({
  result,
  approved,
  taskCreated,
  editing,
  replyBody,
  onApprove,
  onEdit,
  onAskForInfo,
  onCreateTask,
  onReplyBodyChange,
  onEditingChange,
}: ProcessResultCardProps) {
  const dataEntries = Object.entries(result.extractedData).filter(
    ([key]) => key !== "missingInformation",
  );
  const confidence = Math.round(result.confidenceScore * 100);

  return (
    <div className="mt-8 space-y-5">
      <div className="panel overflow-hidden border-signal-100">
        <div className="flex flex-col gap-4 bg-signal-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-signal-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-ink-950">
                  Request processed
                </h2>
                <span className="font-mono text-[10px] text-ink-400">
                  {result.id}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-ink-500">
                Mock AI classified and structured the incoming message.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <IndustryBadge industry={result.industry} />
            <StatusBadge status={approved ? "Approved" : result.status} />
            <span className="rounded-full border border-mint-100 bg-mint-50 px-2.5 py-1 text-xs font-bold text-mint-700">
              {confidence}% confidence
            </span>
          </div>
        </div>
        <div className="grid border-t border-signal-100 sm:grid-cols-3">
          {[
            ["Request type", result.requestType],
            ["Fields extracted", `${dataEntries.length - result.missingFields.length} found`],
            [
              "Human action",
              approved ? "Approved" : "Review required",
            ],
          ].map(([label, value], index) => (
            <div
              key={label}
              className={`px-5 py-4 ${
                index < 2 ? "border-b border-ink-100 sm:border-b-0 sm:border-r" : ""
              }`}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-400">
                {label}
              </p>
              <p className="mt-1 text-sm font-bold text-ink-900">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)]">
        <div className="space-y-5">
          <section className="panel">
            <div className="flex items-center gap-2.5 border-b border-ink-200 px-5 py-4">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-100 text-ink-700">
                <ListChecks className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-ink-900">
                  Extracted request data
                </h3>
                <p className="text-xs text-ink-500">
                  Structured fields ready for review
                </p>
              </div>
            </div>
            <dl className="grid sm:grid-cols-2">
              {dataEntries.map(([key, value], index) => {
                const missing = displayValue(value) === "Not provided";
                return (
                  <div
                    key={key}
                    className={`min-w-0 px-5 py-4 ${
                      index < dataEntries.length - 2 ? "border-b border-ink-100" : ""
                    } ${index % 2 === 0 ? "sm:border-r" : ""}`}
                  >
                    <dt className="text-[10px] font-bold uppercase tracking-[0.09em] text-ink-400">
                      {fieldLabels[key] ?? key}
                    </dt>
                    <dd
                      className={`mt-1.5 break-words text-sm font-semibold leading-5 ${
                        missing ? "text-amber-700" : "text-ink-800"
                      }`}
                    >
                      {displayValue(value)}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>

          <section className="panel overflow-hidden">
            <div className="flex items-center gap-2.5 border-b border-ink-200 px-5 py-4">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink-100 text-ink-700">
                <FileText className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-bold text-ink-900">
                Original message
              </h3>
            </div>
            <div className="max-h-72 overflow-y-auto whitespace-pre-wrap bg-ink-50/60 p-5 font-mono text-xs leading-6 text-ink-600 scrollbar-thin">
              {result.originalMessage}
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <MissingInfoAlert missingFields={result.missingFields} />

          <section className="panel p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-50 text-violet-700">
                <ClipboardCheck className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink-400">
                  Suggested internal task
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-ink-800">
                  {result.suggestedInternalTask}
                </p>
              </div>
            </div>
          </section>

          <SuggestedReplyCard
            reply={result.suggestedCustomerReply}
            body={replyBody}
            editing={editing}
            onBodyChange={onReplyBodyChange}
            onEditingChange={onEditingChange}
          />
        </div>
      </div>

      {taskCreated ? (
        <div className="panel border-mint-100 bg-mint-50 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-mint-700" />
              <div>
                <p className="text-sm font-bold text-mint-700">
                  Task card created successfully
                </p>
                <p className="mt-1 text-xs text-ink-500">
                  Demo task {result.id.replace("REQ", "TASK")} is now in the
                  Approved column.
                </p>
              </div>
            </div>
            <a href="/tasks" className="btn-secondary">
              Open task board
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : (
        <div className="sticky bottom-20 z-20 rounded-xl border border-ink-700 bg-ink-950 p-3 shadow-lift lg:bottom-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="px-2">
              <p className="text-sm font-bold text-white">
                {approved ? "Review approved" : "Human review required"}
              </p>
              <p className="mt-0.5 text-xs text-ink-300">
                {approved
                  ? "The response is approved. Create the operational task."
                  : "AI has prepared the work. You stay in control of the next step."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <button
                type="button"
                className="btn-secondary min-h-10 border-white/15 bg-white/10 text-white hover:bg-white/15"
                onClick={onEdit}
              >
                <Pencil className="h-4 w-4" />
                Edit
              </button>
              <button
                type="button"
                className="btn-secondary min-h-10 border-white/15 bg-white/10 text-white hover:bg-white/15"
                onClick={onAskForInfo}
              >
                <MessageSquareMore className="h-4 w-4" />
                Ask for info
              </button>
              <button
                type="button"
                className="btn-secondary min-h-10 border-white/15 bg-white/10 text-white hover:bg-white/15"
                onClick={onApprove}
                disabled={approved}
              >
                <CheckCircle2 className="h-4 w-4" />
                {approved ? "Approved" : "Approve"}
              </button>
              <button
                type="button"
                className="btn-primary min-h-10"
                onClick={onCreateTask}
                disabled={!approved}
                title={!approved ? "Approve the request first" : undefined}
              >
                <Plus className="h-4 w-4" />
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
