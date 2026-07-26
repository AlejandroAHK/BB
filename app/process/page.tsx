import { AppShell } from "@/components/AppShell";
import { ProcessWorkspace } from "@/components/ProcessWorkspace";

export const metadata = { title: "Process Request" };

export default function ProcessPage() {
  return (
    <AppShell
      eyebrow="AI-assisted workflow"
      title="Process new request"
      description="Turn an incoming email or document into structured, reviewable work."
    >
      <ProcessWorkspace />
    </AppShell>
  );
}
