import React from 'react';
import { clsx } from 'clsx';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

interface NotificationBannerProps {
  variant: 'info' | 'success' | 'warning' | 'danger';
  title: string;
  message?: string;
  onClose?: () => void;
}

export function NotificationBanner({ variant, title, message, onClose }: NotificationBannerProps) {
  const variants = {
    info: {
      bg: 'bg-primary/10',
      border: 'border-primary/20',
      text: 'text-primary',
      icon: Info
    },
    success: {
      bg: 'bg-success/10',
      border: 'border-success/20',
      text: 'text-success',
      icon: CheckCircle
    },
    warning: {
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      text: 'text-warning',
      icon: AlertTriangle
    },
    danger: {
      bg: 'bg-danger/10',
      border: 'border-danger/20',
      text: 'text-danger',
      icon: AlertCircle
    }
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div className={clsx(
      'rounded-lg border p-4',
      config.bg,
      config.border
    )}>
      <div className="flex items-start">
        <Icon className={clsx('h-5 w-5 mt-0.5', config.text)} />
        <div className="ml-3 flex-1">
          <h3 className={clsx('text-sm font-medium', config.text)}>
            {title}
          </h3>
          {message && (
            <p className="mt-1 text-sm text-text-secondary">
              {message}
            </p>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className={clsx(
              'ml-3 p-1 rounded-md hover:bg-black/10 transition-colors',
              config.text
            )}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}