import React from 'react';
import { DashboardCard } from '../ui/DashboardCard';
import { DashboardStats } from '../../types';
import { TrendingUp, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface StatsGridProps {
  stats: DashboardStats;
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <DashboardCard variant="withIcon" icon={<CheckCircle className="h-5 w-5" />}>
        <div>
          <p className="text-text-secondary text-sm">Total Deployments</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">
            {stats.totalDeployments.toLocaleString()}
          </p>
        </div>
      </DashboardCard>
      
      <DashboardCard variant="withIcon" icon={<TrendingUp className="h-5 w-5" />}>
        <div>
          <p className="text-text-secondary text-sm">Success Rate</p>
          <p className="text-2xl font-semibold text-success mt-1">
            {stats.successRate}%
          </p>
        </div>
      </DashboardCard>
      
      <DashboardCard variant="withIcon" icon={<Clock className="h-5 w-5" />}>
        <div>
          <p className="text-text-secondary text-sm">Avg Response Time</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">
            {stats.avgResponseTime}ms
          </p>
        </div>
      </DashboardCard>
      
      <DashboardCard variant="withIcon" icon={<AlertTriangle className="h-5 w-5" />}>
        <div>
          <p className="text-text-secondary text-sm">Active Incidents</p>
          <p className="text-2xl font-semibold text-danger mt-1">
            {stats.activeIncidents}
          </p>
        </div>
      </DashboardCard>
    </div>
  );
}