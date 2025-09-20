import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/views/DashboardView';
import { DeploymentsView } from './components/views/DeploymentsView';
import { IncidentsView } from './components/views/IncidentsView';
import { NotificationBanner } from './components/ui/NotificationBanner';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [notification, setNotification] = useState<{
    variant: 'info' | 'success' | 'warning' | 'danger';
    title: string;
    message: string;
  } | null>(null);

  const handleRollback = (deploymentId: string) => {
    console.log('Rolling back deployment:', deploymentId);
    setNotification({
      variant: 'success',
      title: 'Rollback Initiated',
      message: `Rolling back deployment ${deploymentId} to previous stable version.`
    });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleViewLogs = (deploymentId: string) => {
    console.log('Viewing logs for deployment:', deploymentId);
    setCurrentView('deployments');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView onRollback={handleRollback} onViewLogs={handleViewLogs} />;
      case 'deployments':
        return <DeploymentsView />;
      case 'incidents':
        return <IncidentsView />;
      case 'analytics':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-text-primary">Analytics</h2>
            <p className="text-text-secondary mt-2">Advanced analytics dashboard coming soon.</p>
          </div>
        );
      case 'reports':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-text-primary">Reports</h2>
            <p className="text-text-secondary mt-2">Automated reporting system coming soon.</p>
          </div>
        );
      case 'settings':
        return (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-text-primary">Settings</h2>
            <p className="text-text-secondary mt-2">Configuration panel coming soon.</p>
          </div>
        );
      default:
        return <DashboardView onRollback={handleRollback} onViewLogs={handleViewLogs} />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {notification && (
        <div className="mb-6">
          <NotificationBanner
            variant={notification.variant}
            title={notification.title}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        </div>
      )}
      {renderView()}
    </AppShell>
  );
}

export default App;