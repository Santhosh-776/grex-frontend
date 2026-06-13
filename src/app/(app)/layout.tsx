import { WorkspaceWrapper } from "@/components/dashboard/workspace-wrapper";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WorkspaceWrapper>{children}</WorkspaceWrapper>;
}
