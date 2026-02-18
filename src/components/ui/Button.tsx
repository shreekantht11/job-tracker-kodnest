import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-sans font-medium rounded-[6px] transition-all cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed';

  const sizes = {
    sm: 'text-[14px] px-[16px] py-[8px]',
    md: 'text-[16px] px-[24px] py-[8px]',
  };

  const variants = {
    primary:
      'bg-accent text-white border border-accent hover:bg-accent-hover hover:border-accent-hover active:bg-accent-hover',
    secondary:
      'bg-transparent text-accent border border-accent hover:bg-accent hover:text-white active:bg-accent-hover active:text-white',
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
