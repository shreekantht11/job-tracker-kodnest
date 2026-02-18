import type { ReactNode } from 'react';
import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { PrimaryWorkspace } from './PrimaryWorkspace';
import { SecondaryPanel } from './SecondaryPanel';
import { ProofFooter } from './ProofFooter';

interface PageLayoutProps {
  projectName?: string;
  currentStep?: number;
  totalSteps?: number;
  status?: 'not-started' | 'in-progress' | 'shipped';
  headline: string;
  subtext?: string;
  panelTitle?: string;
  panelDescription?: string;
  panelContent?: ReactNode;
  children: ReactNode;
}

export function PageLayout({
  projectName,
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  panelTitle,
  panelDescription,
  panelContent,
  children,
}: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        projectName={projectName}
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />

      <ContextHeader headline={headline} subtext={subtext} />

      <div className="flex-1">
        <div className="max-w-[1280px] mx-auto px-[24px] flex gap-[40px]">
          <PrimaryWorkspace>{children}</PrimaryWorkspace>
          <SecondaryPanel
            title={panelTitle}
            description={panelDescription}
          >
            {panelContent}
          </SecondaryPanel>
        </div>
      </div>

      <ProofFooter />
    </div>
  );
}
