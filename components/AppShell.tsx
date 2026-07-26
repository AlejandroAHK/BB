import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";

interface AppShellProps {
  children: ReactNode;
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
}

export function AppShell({
  children,
  title,
  description,
  eyebrow,
  actions,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-ink-50">
      <Sidebar />
      <div className="lg:pl-64">
        <Header
          title={title}
          description={description}
          eyebrow={eyebrow}
          actions={actions}
        />
        <main className="px-4 py-6 pb-24 md:px-8 md:py-8 lg:pb-8">
          <div className="mx-auto max-w-[1480px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
