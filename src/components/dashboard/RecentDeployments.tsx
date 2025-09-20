import React from 'react';
import { DashboardCard } from '../ui/DashboardCard';
import { DeploymentStatusBadge } from '../ui/DeploymentStatusBadge';
import { ActionButton } from '../ui/ActionButton';
import { Deployment, Project } from '../../types';
import { RotateCcw, Eye } from 'lucide-react';

interface RecentDeploymentsProps {
  deployments: Deployment[];
  projects: Project[];
  onRollback?: (deploymentId: string) => void;
  onViewLogs?: (deploymentId: string) => void;
}

export function RecentDeployments({ 
  deployments, 
  projects, 
  onRollback, 
  onViewLogs 
}: RecentDeploymentsProps) {
  const getProject = (projectId: string) => 
    projects.find(p => p.projectId === projectId);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'success': return 'success';
      case 'failed': return 'failed';
      case 'in-progress': return 'inProgress';
      case 'canceled': return 'canceled';
      default: return 'inProgress';
    }
  };

  return (
    <DashboardCard>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Recent Deployments</h3>
        <ActionButton variant="outline" size="sm">
          View All
        </ActionButton>
      </div>
      
      <div className="space-y-4">
        {deployments.slice(0, 5).map((deployment) => {
          const project = getProject(deployment.projectId);
          return (
            <div key={deployment.deploymentId} className="flex items-center justify-between p-3 bg-bg rounded-md">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-medium text-text-primary">
                    {project?.name || 'Unknown Project'}
                  </h4>
                  <DeploymentStatusBadge variant={getStatusVariant(deployment.status)}>
                    {deployment.status.replace('-', ' ')}
                  </DeploymentStatusBadge>
                </div>
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <span>{project?.platform}</span>
                  <span>{deployment.commitHash.substring(0, 7)}</span>
                  <span>{new Date(deployment.deploymentTime).toLocaleString()}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <ActionButton 
                  variant="outline" 
                  size="sm"
                  onClick={() => onViewLogs?.(deployment.deploymentId)}
                >
                  <Eye className="h-4 w-4 mr-1" />
                  Logs
                </ActionButton>
                {deployment.status === 'failed' && (
                  <ActionButton 
                    variant="danger" 
                    size="sm"
                    onClick={() => onRollback?.(deployment.deploymentId)}
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    Rollback
                  </ActionButton>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}