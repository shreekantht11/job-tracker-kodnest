import type { ReactNode } from 'react';
import { Badge } from '../ui/Badge';

interface TopBarProps {
  projectName?: string;
  currentStep?: number;
  totalSteps?: number;
  status?: 'not-started' | 'in-progress' | 'shipped';
  children?: ReactNode;
}

export function TopBar({
  projectName = 'KodNest Premium Build System',
  currentStep = 1,
  totalSteps = 5,
  status = 'not-started',
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-border">
      <div className="max-w-[1280px] mx-auto px-[24px] h-[64px] flex items-center justify-between">
        <div className="flex items-center gap-[8px]">
          <span className="text-[16px] font-semibold text-primary tracking-tight">
            {projectName}
          </span>
        </div>

        <div className="flex items-center">
          <span className="text-[14px] text-muted font-medium">
            Step {currentStep}{' '}
            <span className="text-border-strong">/</span>{' '}
            {totalSteps}
          </span>
        </div>

        <div className="flex items-center">
          <Badge status={status} />
        </div>
      </div>
    </header>
  );
}
