import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { AIAssistantDrawer } from './components/ai/AIAssistantDrawer';
import { JudgeTourOverlay } from './components/common/JudgeTourOverlay';
import { ArchitectureModal } from './components/modals/ArchitectureModal';
import { CommandCenter } from './components/pages/CommandCenter';
import { TransactionsPage } from './components/pages/TransactionsPage';
import { VerificationEnginePage } from './components/pages/VerificationEnginePage';
import { RingDetectionPage } from './components/pages/RingDetectionPage';
import { DecisionSimulatorPage } from './components/pages/DecisionSimulatorPage';
import { ChargebackStudioPage } from './components/pages/ChargebackStudioPage';
import { ModelPerformancePage } from './components/pages/ModelPerformancePage';
import { CaseManagementPage } from './components/pages/CaseManagementPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { SentinelBootSequence } from './components/common/SentinelBootSequence';
import { ToastProvider } from './components/common/SentinelToast';

const AppContent: React.FC = () => {
  const { activePage } = useApp();

  const renderActivePage = () => {
    switch (activePage) {
      case 'command-center':
        return <CommandCenter />;
      case 'transactions':
        return <TransactionsPage />;
      case 'verification-engine':
        return <VerificationEnginePage />;
      case 'ring-detection':
        return <RingDetectionPage />;
      case 'decision-simulator':
        return <DecisionSimulatorPage />;
      case 'chargeback-studio':
        return <ChargebackStudioPage />;
      case 'model-performance':
        return <ModelPerformancePage />;
      case 'case-management':
        return <CaseManagementPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <ToastProvider>
      <div className="h-screen w-full overflow-hidden bg-[#070a11] text-slate-100 flex flex-row antialiased selection:bg-indigo-500 selection:text-white font-sans relative">
        {/* Startup Boot Sequence (Runs on initial session load) */}
        <SentinelBootSequence />

        {/* Persistent Left Sidebar (Desktop + Mobile Drawer) */}
        <Sidebar />

        {/* Main App Content Viewport */}
        <div className="flex-1 flex flex-col h-screen min-w-0 overflow-hidden bg-[#070a11] sentinel-bg-grid">
          <Header />
          <main className="flex-1 overflow-y-auto overflow-x-hidden min-w-0">
            {renderActivePage()}
          </main>
        </div>

        {/* Persistent Dockable AI Risk Analyst Drawer */}
        <AIAssistantDrawer />

        {/* Guided 5-Step Hackathon Judge Tour Overlay */}
        <JudgeTourOverlay />

        {/* Technical Architecture & Whitepaper Modal */}
        <ArchitectureModal />
      </div>
    </ToastProvider>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

