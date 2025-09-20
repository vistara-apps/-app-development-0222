import React from 'react';
import { clsx } from 'clsx';

interface ActionButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function ActionButton({ 
  children, 
  variant = 'primary', 
  size = 'md',
  onClick,
  disabled,
  className 
}: ActionButtonProps) {
  const variants = {
    primary: 'bg-primary hover:bg-primary/90 text-white border-transparent',
    outline: 'bg-transparent hover:bg-surface border-border text-text-primary',
    danger: 'bg-danger hover:bg-danger/90 text-white border-transparent'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center rounded-md border font-medium',
        'transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}