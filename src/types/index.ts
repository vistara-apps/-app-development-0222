export interface User {
  userId: string;
  email: string;
  planTier: 'free' | 'pro' | 'enterprise';
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  projectId: string;
  userId: string;
  name: string;
  platform: 'vercel' | 'netlify' | 'aws-amplify';
  repositoryUrl: string;
  deploymentSettings: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Deployment {
  deploymentId: string;
  projectId: string;
  commitHash: string;
  status: 'success' | 'failed' | 'in-progress' | 'canceled';
  deploymentTime: string;
  healthCheckStatus: 'passed' | 'failed' | 'pending';
  logs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface IncidentRecord {
  incidentId: string;
  deploymentId: string;
  projectId: string;
  detectedAt: string;
  resolvedAt?: string;
  failureReason: string;
  actionsTaken: string[];
  postMortemAnalysis?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalDeployments: number;
  successRate: number;
  avgResponseTime: number;
  activeIncidents: number;
}