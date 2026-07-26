import { Check, Copy, Mail, Pencil, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { CustomerReply } from "@/types";

interface SuggestedReplyCardProps {
  reply: CustomerReply;
  body: string;
  editing: boolean;
  onBodyChange: (body: string) => void;
  onEditingChange: (editing: boolean) => void;
}

export function SuggestedReplyCard({
  reply,
  body,
  editing,
  onBodyChange,
  onEditingChange,
}: SuggestedReplyCardProps) {
  const [copied, setCopied] = useState(false);

  async function copyReply() {
    try {
      await navigator.clipboard.writeText(`Subject: ${reply.subject}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="panel overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-ink-200 bg-ink-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-signal-100 text-signal-700">
            <Mail className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-ink-900">
              Suggested customer reply
            </h3>
            <p className="text-xs text-ink-500">
              Draft only · no automatic sending
            </p>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onEditingChange(!editing)}
            className="btn-quiet min-h-8 px-2.5 py-1 text-xs"
          >
            <Pencil className="h-3.5 w-3.5" />
            {editing ? "Done editing" : "Edit"}
          </button>
          <button
            type="button"
            onClick={copyReply}
            className="btn-quiet min-h-8 px-2.5 py-1 text-xs"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-mint-700" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="border-b border-ink-100 pb-4">
          <span className="mr-2 text-xs font-bold uppercase tracking-[0.08em] text-ink-400">
            Subject
          </span>
          <span className="text-sm font-semibold text-ink-800">
            {reply.subject}
          </span>
        </div>
        {editing ? (
          <textarea
            className="field-control mt-4 min-h-64 resize-y font-sans leading-6"
            value={body}
            onChange={(event) => onBodyChange(event.target.value)}
            aria-label="Edit suggested customer reply"
          />
        ) : (
          <div className="mt-4 whitespace-pre-wrap text-sm leading-6 text-ink-700">
            {body}
          </div>
        )}
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-signal-50 px-3 py-2.5 text-xs font-semibold text-signal-700">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          Human approval is required before this reply can be sent.
        </div>
      </div>
    </section>
  );
}
