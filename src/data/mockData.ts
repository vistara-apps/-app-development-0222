import { Project, Deployment, IncidentRecord, DashboardStats } from '../types';

export const mockProjects: Project[] = [
  {
    projectId: '1',
    userId: 'user1',
    name: 'E-commerce Frontend',
    platform: 'vercel',
    repositoryUrl: 'https://github.com/company/ecommerce-frontend',
    deploymentSettings: {},
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z'
  },
  {
    projectId: '2',
    userId: 'user1',
    name: 'Marketing Site',
    platform: 'netlify',
    repositoryUrl: 'https://github.com/company/marketing-site',
    deploymentSettings: {},
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z'
  },
  {
    projectId: '3',
    userId: 'user1',
    name: 'API Gateway',
    platform: 'aws-amplify',
    repositoryUrl: 'https://github.com/company/api-gateway',
    deploymentSettings: {},
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z'
  }
];

export const mockDeployments: Deployment[] = [
  {
    deploymentId: '1',
    projectId: '1',
    commitHash: 'abc123',
    status: 'success',
    deploymentTime: '2024-01-25T10:30:00Z',
    healthCheckStatus: 'passed',
    logs: ['Build started', 'Dependencies installed', 'Build completed', 'Health checks passed'],
    createdAt: '2024-01-25T10:30:00Z',
    updatedAt: '2024-01-25T10:35:00Z'
  },
  {
    deploymentId: '2',
    projectId: '2',
    commitHash: 'def456',
    status: 'failed',
    deploymentTime: '2024-01-25T11:00:00Z',
    healthCheckStatus: 'failed',
    logs: ['Build started', 'Dependencies installed', 'Build failed: Module not found'],
    createdAt: '2024-01-25T11:00:00Z',
    updatedAt: '2024-01-25T11:05:00Z'
  },
  {
    deploymentId: '3',
    projectId: '1',
    commitHash: 'ghi789',
    status: 'in-progress',
    deploymentTime: '2024-01-25T12:00:00Z',
    healthCheckStatus: 'pending',
    logs: ['Build started', 'Dependencies installing...'],
    createdAt: '2024-01-25T12:00:00Z',
    updatedAt: '2024-01-25T12:02:00Z'
  }
];

export const mockIncidents: IncidentRecord[] = [
  {
    incidentId: '1',
    deploymentId: '2',
    projectId: '2',
    detectedAt: '2024-01-25T11:05:00Z',
    resolvedAt: '2024-01-25T11:20:00Z',
    failureReason: 'Missing dependency in package.json',
    actionsTaken: ['Rolled back to previous deployment', 'Fixed package.json', 'Redeployed'],
    postMortemAnalysis: 'Team member forgot to add new dependency to package.json after local development.',
    createdAt: '2024-01-25T11:05:00Z',
    updatedAt: '2024-01-25T11:20:00Z'
  }
];

export const mockDashboardStats: DashboardStats = {
  totalDeployments: 158,
  successRate: 92.4,
  avgResponseTime: 245,
  activeIncidents: 1
};

export const mockChartData = {
  deploymentTrends: [
    { date: '2024-01-20', successful: 12, failed: 1 },
    { date: '2024-01-21', successful: 8, failed: 2 },
    { date: '2024-01-22', successful: 15, failed: 0 },
    { date: '2024-01-23', successful: 10, failed: 3 },
    { date: '2024-01-24', successful: 18, failed: 1 },
    { date: '2024-01-25', successful: 14, failed: 2 }
  ],
  responseTime: [
    { time: '00:00', value: 230 },
    { time: '04:00', value: 180 },
    { time: '08:00', value: 320 },
    { time: '12:00', value: 280 },
    { time: '16:00', value: 240 },
    { time: '20:00', value: 190 }
  ],
  platformDistribution: [
    { platform: 'Vercel', deployments: 85 },
    { platform: 'Netlify', platforms: 45 },
    { platform: 'AWS Amplify', deployments: 28 }
  ]
};