import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-[8px]">
      {label && (
        <label
          htmlFor={inputId}
          className="text-[14px] font-medium text-primary"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-[16px] py-[8px] text-[16px] font-sans text-primary bg-white border border-border rounded-[6px] outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent ${className}`}
        {...props}
      />
    </div>
  );
}
