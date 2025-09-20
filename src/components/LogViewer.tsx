import React from 'react';

interface LogViewerProps {
  logs: string[];
  variant?: 'default';
}

export function LogViewer({ logs, variant = 'default' }: LogViewerProps) {
  return (
    <div className="bg-bg rounded-lg p-4 border border-border font-mono text-sm">
      <div className="max-h-64 overflow-y-auto scrollbar-thin">
        {logs.map((log, index) => (
          <div key={index} className="text-text-secondary py-1">
            <span className="text-text-secondary/60 mr-2">
              {String(index + 1).padStart(2, '0')}
            </span>
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}