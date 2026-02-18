import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message: string;
  suggestion?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  suggestion,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="border border-accent/20 bg-accent/5 rounded-[6px] p-[24px] flex flex-col gap-[16px]">
      <div className="flex items-start gap-[16px]">
        <AlertCircle size={20} className="text-accent mt-[2px] shrink-0" />
        <div className="flex flex-col gap-[8px]">
          <p className="text-[16px] font-medium text-primary m-0">{title}</p>
          <p className="text-[14px] text-muted m-0 leading-[1.6]">{message}</p>
          {suggestion && (
            <p className="text-[14px] text-primary m-0 leading-[1.6]">
              <span className="font-medium">Try this:</span> {suggestion}
            </p>
          )}
        </div>
      </div>
      {onRetry && (
        <div className="ml-[36px]">
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}
