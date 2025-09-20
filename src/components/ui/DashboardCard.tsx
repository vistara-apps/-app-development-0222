import React from 'react';
import { clsx } from 'clsx';

interface DashboardCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'withIcon';
  icon?: React.ReactNode;
}

export function DashboardCard({ 
  children, 
  className, 
  variant = 'default',
  icon 
}: DashboardCardProps) {
  return (
    <div className={clsx(
      'bg-surface rounded-lg p-6 border border-border shadow-card',
      'hover:border-border/60 transition-colors duration-200',
      className
    )}>
      {variant === 'withIcon' && icon && (
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary/10 rounded-md text-primary">
            {icon}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}