import type { ReactNode } from 'react';

interface SecondaryPanelProps {
  title?: string;
  description?: string;
  children?: ReactNode;
}

export function SecondaryPanel({
  title,
  description,
  children,
}: SecondaryPanelProps) {
  return (
    <aside className="flex-[3] min-w-[280px]">
      <div className="sticky top-[88px] flex flex-col gap-[24px]">
        {(title || description) && (
          <div className="flex flex-col gap-[8px]">
            {title && (
              <h3 className="text-[16px] font-serif font-semibold text-primary m-0">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-[14px] text-muted m-0 leading-[1.6]">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </aside>
  );
}
