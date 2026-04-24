import type { HTMLAttributes, ReactNode } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ className = '', children, ...props }: Props) {
  return (
    <div className={`glass-card rounded-[28px] ${className}`} {...props}>
      {children}
    </div>
  );
}
