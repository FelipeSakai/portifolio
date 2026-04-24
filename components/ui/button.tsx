import type { AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[linear-gradient(135deg,rgba(138,77,255,0.98),rgba(95,124,255,0.92))] text-white shadow-[0_18px_45px_rgba(120,64,255,0.28)]',
  secondary: 'border border-white/14 bg-white/3 text-white/90 hover:bg-white/7',
};

export function Button({ className = '', variant = 'primary', children, ...props }: Props) {
  return (
    <a
      data-variant={variant}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium tracking-[-0.01em] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_rgba(0,0,0,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
