import { Inbox } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title?: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = 'Nothing here yet',
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-[64px] px-[24px] text-center">
      <Inbox size={40} className="text-border-strong mb-[16px]" strokeWidth={1.5} />
      <p className="text-[18px] font-serif font-semibold text-primary m-0 mb-[8px]">
        {title}
      </p>
      <p className="text-[14px] text-muted m-0 max-w-[400px] leading-[1.6]">
        {message}
      </p>
      {actionLabel && onAction && (
        <div className="mt-[24px]">
          <Button variant="primary" size="sm" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
