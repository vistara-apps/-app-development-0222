import React from 'react';
import { DashboardCard } from '../ui/DashboardCard';
import { DeploymentStatusBadge } from '../ui/DeploymentStatusBadge';
import { ActionButton } from '../ui/ActionButton';
import { mockIncidents, mockProjects } from '../../data/mockData';
import { FileText, Eye } from 'lucide-react';

export function IncidentsView() {
  const [selectedIncident, setSelectedIncident] = React.useState<string | null>(null);
  
  const getProject = (projectId: string) => 
    mockProjects.find(p => p.projectId === projectId);

  const selectedIncidentData = mockIncidents.find(i => i.incidentId === selectedIncident);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-text-primary">Incidents</h2>

      <DashboardCard>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Incidents</h3>
        <div className="space-y-4">
          {mockIncidents.map((incident) => {
            const project = getProject(incident.projectId);
            return (
              <div key={incident.incidentId} className="p-4 bg-bg rounded-md border border-border">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium text-text-primary">
                        {project?.name} - Deployment Failure
                      </h4>
                      <DeploymentStatusBadge variant={incident.resolvedAt ? 'success' : 'failed'}>
                        {incident.resolvedAt ? 'Resolved' : 'Active'}
                      </DeploymentStatusBadge>
                    </div>
                    <p className="text-text-secondary mb-2">{incident.failureReason}</p>
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span>Detected: {new Date(incident.detectedAt).toLocaleString()}</span>
                      {incident.resolvedAt && (
                        <span>Resolved: {new Date(incident.resolvedAt).toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                  <ActionButton 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedIncident(incident.incidentId)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View Details
                  </ActionButton>
                </div>
              </div>
            );
          })}
        </div>
      </DashboardCard>

      {selectedIncidentData && (
        <DashboardCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">
              Incident Post-Mortem
            </h3>
            <ActionButton 
              variant="outline" 
              size="sm"
              onClick={() => setSelectedIncident(null)}
            >
              Close
            </ActionButton>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-text-primary mb-2">Failure Reason</h4>
              <p className="text-text-secondary">{selectedIncidentData.failureReason}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-text-primary mb-2">Actions Taken</h4>
              <ul className="list-disc list-inside space-y-1">
                {selectedIncidentData.actionsTaken.map((action, index) => (
                  <li key={index} className="text-text-secondary">{action}</li>
                ))}
              </ul>
            </div>
            
            {selectedIncidentData.postMortemAnalysis && (
              <div>
                <h4 className="font-medium text-text-primary mb-2">Analysis</h4>
                <p className="text-text-secondary">{selectedIncidentData.postMortemAnalysis}</p>
              </div>
            )}
            
            <ActionButton variant="primary">
              <FileText className="h-4 w-4 mr-2" />
              Generate Full Report
            </ActionButton>
          </div>
        </DashboardCard>
      )}
    </div>
  );
}