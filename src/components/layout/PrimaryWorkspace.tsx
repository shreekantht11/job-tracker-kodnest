import type { ReactNode } from 'react';

interface PrimaryWorkspaceProps {
  children: ReactNode;
}

export function PrimaryWorkspace({ children }: PrimaryWorkspaceProps) {
  return (
    <main className="flex-[7] min-w-0">
      <div className="flex flex-col gap-[24px]">{children}</div>
    </main>
  );
}
