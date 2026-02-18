import { useState } from 'react';
import { Copy, CheckCheck } from 'lucide-react';

interface PromptBoxProps {
  content: string;
  className?: string;
}

export function PromptBox({ content, className = '' }: PromptBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative ${className}`}>
      <pre className="bg-white border border-border rounded-[6px] p-[16px] pr-[48px] text-[14px] font-mono text-primary leading-[1.6] whitespace-pre-wrap break-words m-0">
        {content}
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        className="absolute top-[8px] right-[8px] flex items-center justify-center w-[32px] h-[32px] bg-transparent border border-border rounded-[6px] cursor-pointer transition-all hover:border-accent hover:text-accent text-muted"
        aria-label="Copy to clipboard"
      >
        {copied ? (
          <CheckCheck size={16} className="text-success" />
        ) : (
          <Copy size={16} />
        )}
      </button>
    </div>
  );
}
