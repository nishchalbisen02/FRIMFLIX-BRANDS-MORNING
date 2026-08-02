import { ReactNode } from 'react';

export function TornPanel({
  children,
  variant = 'default',
  className = '',
}: {
  children: ReactNode;
  variant?: 'default' | 'alt';
  className?: string;
}) {
  const clipClass = variant === 'alt' ? 'torn-panel-alt' : 'torn-panel';
  return <div className={`${clipClass} bg-ink text-paper ${className}`}>{children}</div>;
}
