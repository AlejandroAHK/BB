import { Plus } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { RequestTable } from "@/components/RequestTable";
import { inboxRequests } from "@/data/demoData";

export const metadata = { title: "Requests" };

export default function RequestsPage() {
  return (
    <AppShell
      eyebrow="Request management"
      title="Requests inbox"
      description="A single operational queue for manufacturing and logistics requests."
      actions={
        <Link href="/process" className="btn-primary">
          <Plus className="h-4 w-4" />
          Process new request
        </Link>
      }
    >
      <RequestTable requests={inboxRequests} />
    </AppShell>
  );
}
