import React from 'react';
import { clsx } from 'clsx';

interface DeploymentStatusBadgeProps {
  variant: 'success' | 'failed' | 'inProgress' | 'canceled';
  children: React.ReactNode;
}

export function DeploymentStatusBadge({ variant, children }: DeploymentStatusBadgeProps) {
  const variants = {
    success: 'bg-success/10 text-success border-success/20',
    failed: 'bg-danger/10 text-danger border-danger/20',
    inProgress: 'bg-warning/10 text-warning border-warning/20',
    canceled: 'bg-text-secondary/10 text-text-secondary border-text-secondary/20'
  };

  return (
    <span className={clsx(
      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border',
      variants[variant]
    )}>
      {children}
    </span>
  );
}