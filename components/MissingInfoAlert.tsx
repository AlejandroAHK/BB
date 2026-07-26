import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function MissingInfoAlert({
  missingFields,
}: {
  missingFields: string[];
}) {
  if (missingFields.length === 0) {
    return (
      <div className="rounded-xl border border-mint-100 bg-mint-50 p-4">
        <div className="flex gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint-700" />
          <div>
            <p className="text-sm font-bold text-mint-700">
              All required information found
            </p>
            <p className="mt-1 text-xs leading-5 text-ink-500">
              The request is ready for a human review.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <div>
          <p className="text-sm font-bold text-amber-700">
            {missingFields.length} required{" "}
            {missingFields.length === 1 ? "field is" : "fields are"} missing
          </p>
          <ul className="mt-2 space-y-1.5">
            {missingFields.map((field) => (
              <li
                key={field}
                className="flex items-center gap-2 text-xs font-medium text-ink-700"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-700" />
                {field}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
