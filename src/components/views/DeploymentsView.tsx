import React from 'react';
import { DashboardCard } from '../ui/DashboardCard';
import { DeploymentStatusBadge } from '../ui/DeploymentStatusBadge';
import { ActionButton } from '../ui/ActionButton';
import { LogViewer } from '../LogViewer';
import { mockDeployments, mockProjects } from '../../data/mockData';
import { Eye, RotateCcw, Play } from 'lucide-react';

export function DeploymentsView() {
  const [selectedDeployment, setSelectedDeployment] = React.useState<string | null>(null);
  
  const getProject = (projectId: string) => 
    mockProjects.find(p => p.projectId === projectId);

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'success': return 'success';
      case 'failed': return 'failed';
      case 'in-progress': return 'inProgress';
      case 'canceled': return 'canceled';
      default: return 'inProgress';
    }
  };

  const selectedDeploymentData = mockDeployments.find(d => d.deploymentId === selectedDeployment);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-text-primary">Deployments</h2>
        <ActionButton variant="primary">
          <Play className="h-4 w-4 mr-2" />
          Trigger Deployment
        </ActionButton>
      </div>

      <DashboardCard>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Project</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Platform</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Status</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Commit</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Time</th>
                <th className="text-left py-3 px-4 font-medium text-text-secondary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockDeployments.map((deployment) => {
                const project = getProject(deployment.projectId);
                return (
                  <tr key={deployment.deploymentId} className="border-b border-border/50">
                    <td className="py-3 px-4 font-medium text-text-primary">
                      {project?.name || 'Unknown Project'}
                    </td>
                    <td className="py-3 px-4 text-text-secondary capitalize">
                      {project?.platform}
                    </td>
                    <td className="py-3 px-4">
                      <DeploymentStatusBadge variant={getStatusVariant(deployment.status)}>
                        {deployment.status.replace('-', ' ')}
                      </DeploymentStatusBadge>
                    </td>
                    <td className="py-3 px-4 font-mono text-text-secondary">
                      {deployment.commitHash.substring(0, 7)}
                    </td>
                    <td className="py-3 px-4 text-text-secondary">
                      {new Date(deployment.deploymentTime).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <ActionButton 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedDeployment(deployment.deploymentId)}
                        >
                          <Eye className="h-4 w-4" />
                        </ActionButton>
                        {deployment.status === 'failed' && (
                          <ActionButton variant="danger" size="sm">
                            <RotateCcw className="h-4 w-4" />
                          </ActionButton>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      {selectedDeploymentData && (
        <DashboardCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">
              Deployment Logs - {getProject(selectedDeploymentData.projectId)?.name}
            </h3>
            <ActionButton 
              variant="outline" 
              size="sm"
              onClick={() => setSelectedDeployment(null)}
            >
              Close
            </ActionButton>
          </div>
          <LogViewer logs={selectedDeploymentData.logs} />
        </DashboardCard>
      )}
    </div>
  );
}