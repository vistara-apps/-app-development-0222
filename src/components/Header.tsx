import React from 'react';
import { Bell, Settings, User, Search } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 border-b border-border bg-surface px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold text-text-primary">
          DeployGuard
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary h-4 w-4" />
          <input
            type="text"
            placeholder="Search projects..."
            className="pl-10 pr-4 py-2 bg-bg border border-border rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary/50 w-64"
          />
        </div>
        
        <button className="p-2 hover:bg-bg rounded-md transition-colors relative">
          <Bell className="h-5 w-5 text-text-secondary" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-danger rounded-full"></span>
        </button>
        
        <button className="p-2 hover:bg-bg rounded-md transition-colors">
          <Settings className="h-5 w-5 text-text-secondary" />
        </button>
        
        <button className="p-2 hover:bg-bg rounded-md transition-colors">
          <User className="h-5 w-5 text-text-secondary" />
        </button>
      </div>
    </header>
  );
}