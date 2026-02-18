export function ProofPage() {
  const artifacts = [
    { label: 'UI Built', description: 'Landing page, navigation, and all route shells are complete.' },
    { label: 'Preferences Form', description: 'Settings page with role, location, mode, and experience fields.' },
    { label: 'Dashboard Shell', description: 'Empty state with stat strip and configure CTA.' },
    { label: 'Saved & Digest', description: 'Premium empty states with contextual next-action prompts.' },
    { label: 'Dataset Loaded', description: 'Realistic job dataset wired to dashboard.' },
    { label: 'Matching Logic', description: 'Preference-based filtering applied to dataset.' },
    { label: 'Digest Sent', description: 'Daily 9AM digest generated and delivered.' },
    { label: 'Deployed', description: 'Application live on production URL.' },
  ];

  return (
    <div className="py-[40px]">
      <div className="max-w-[720px]">
        <h1 className="text-[40px] font-serif font-semibold text-primary m-0 leading-[1.15] tracking-tight">
          Proof of Build
        </h1>
        <p className="text-[16px] text-muted m-0 mt-[16px] leading-[1.7]">
          A record of every milestone completed in this project. Each item will be verified and checked off as the build progresses.
        </p>
      </div>

      <div className="mt-[40px] flex flex-col gap-[1px] bg-border rounded-[6px] overflow-hidden border border-border">
        {artifacts.map((item, i) => (
          <div
            key={item.label}
            className="flex items-start gap-[16px] bg-white px-[24px] py-[20px]"
          >
            {/* Step number */}
            <span className="text-[13px] font-mono text-muted mt-[2px] w-[20px] shrink-0 select-none">
              {String(i + 1).padStart(2, '0')}
            </span>

            {/* Unchecked box */}
            <span className="mt-[3px] w-[16px] h-[16px] shrink-0 rounded-[3px] border border-border-strong bg-surface" />

            {/* Content */}
            <div className="flex flex-col gap-[4px] flex-1 min-w-0">
              <p className="text-[15px] font-sans font-medium text-primary m-0">
                {item.label}
              </p>
              <p className="text-[13px] text-muted m-0 leading-[1.6]">
                {item.description}
              </p>
            </div>

            {/* Status pill */}
            <span className="shrink-0 mt-[2px] px-[12px] py-[4px] text-[12px] font-sans font-medium text-muted bg-surface border border-border rounded-full">
              Pending
            </span>
          </div>
        ))}
      </div>

      <div className="mt-[24px] px-[24px] py-[16px] bg-white border border-border rounded-[6px]">
        <p className="text-[13px] text-muted m-0 leading-[1.6]">
          Proof inputs and screenshot uploads will be wired in the next step. This view reflects the full build checklist.
        </p>
      </div>
    </div>
  );
}
