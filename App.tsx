import React, { Suspense, lazy } from 'react';
import { useDeviceDetection } from './hooks/useDeviceDetection';

// Lazy load components para carregamento mais rápido
const MobileApp = lazy(() => import('./MobileApp'));
const DesktopApp = lazy(() => import('./DesktopApp'));

// Loading spinner component
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-background-light">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-600 font-medium">Carregando...</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const { isMobile } = useDeviceDetection();

  // Render Mobile or Desktop app based on device detection
  return (
    <Suspense fallback={<LoadingSpinner />}>
      {isMobile ? <MobileApp /> : <DesktopApp />}
    </Suspense>
  );
};

export default App;