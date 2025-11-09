import React, { useState } from 'react';
import ManagementPortal from './components/ManagementPortal';
import ResidentPortal from './components/resident/ResidentPortal';
import LoginPage from './components/LoginPage';
import LandingPage from './components/landing/LandingPage';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'management' | 'resident'>('landing');

  const handleNavigateToLogin = () => {
    setView('login');
  };

  const handleBackToHome = () => {
    setView('landing');
  };

  const handleLogin = (portal: 'management' | 'resident') => {
    setView(portal);
  };

  const handleLogout = () => {
    setView('login');
  };

  switch (view) {
    case 'landing':
      return <LandingPage onNavigateToLogin={handleNavigateToLogin} />;
    case 'management':
      return <ManagementPortal onLogout={handleLogout} />;
    case 'resident':
      return <ResidentPortal onLogout={handleLogout} />;
    case 'login':
    default:
      return <LoginPage onLogin={handleLogin} onBackToHome={handleBackToHome} />;
  }
};

export default App;