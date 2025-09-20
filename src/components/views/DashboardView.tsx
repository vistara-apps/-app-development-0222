import React from 'react';
import { StatsGrid } from '../dashboard/StatsGrid';
import { RecentDeployments } from '../dashboard/RecentDeployments';
import { DashboardCard } from '../ui/DashboardCard';
import { NotificationBanner } from '../ui/NotificationBanner';
import { DeploymentChart } from '../charts/DeploymentChart';
import { ResponseTimeChart } from '../charts/ResponseTimeChart';
import { 
  mockDashboardStats, 
  mockDeployments, 
  mockProjects, 
  mockChartData 
} from '../../data/mockData';

interface DashboardViewProps {
  onRollback?: (deploymentId: string) => void;
  onViewLogs?: (deploymentId: string) => void;
}

export function DashboardView({ onRollback, onViewLogs }: DashboardViewProps) {
  const [showNotification, setShowNotification] = React.useState(true);

  return (
    <div className="space-y-6">
      {showNotification && (
        <NotificationBanner
          variant="warning"
          title="Deployment Failed"
          message="Marketing Site deployment failed 5 minutes ago. Health check detected API timeout."
          onClose={() => setShowNotification(false)}
        />
      )}
      
      <StatsGrid stats={mockDashboardStats} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard>
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Deployment Trends
          </h3>
          <DeploymentChart data={mockChartData.deploymentTrends} />
        </DashboardCard>
        
        <DashboardCard>
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Response Time (24h)
          </h3>
          <ResponseTimeChart data={mockChartData.responseTime} />
        </DashboardCard>
      </div>
      
      <RecentDeployments 
        deployments={mockDeployments}
        projects={mockProjects}
        onRollback={onRollback}
        onViewLogs={onViewLogs}
      />
    </div>
  );
}