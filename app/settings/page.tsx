import { AppShell } from "@/components/AppShell";
import { SettingsWorkspace } from "@/components/SettingsWorkspace";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <AppShell
      eyebrow="Workspace configuration"
      title="Settings"
      description="Configure demo defaults, templates, rules and required fields."
    >
      <SettingsWorkspace />
    </AppShell>
  );
}
