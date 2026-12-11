import React, { useState } from 'react';
import { ToastProvider } from './components/ToastContext';
import ToastContainer from './components/ToastContainer';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ToolView from './components/ToolView';

const App = () => {
  const [currentTool, setCurrentTool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);

  const handleLogoClick = () => {
    setCurrentTool(null);
    setSearchQuery('');
  };

  const handleToolSelect = (toolId) => {
    setCurrentTool(toolId);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setCurrentTool(null);
  };

  return (
    <ToastProvider>
      <div className="app-container">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showFavorites={showFavorites}
          onToggleFavorites={() => setShowFavorites((prev) => !prev)}
          onLogoClick={handleLogoClick}
        />

        {currentTool ? (
          <ToolView toolId={currentTool} onBack={handleBack} />
        ) : (
          <Dashboard
            searchQuery={searchQuery}
            showFavorites={showFavorites}
            onToolSelect={handleToolSelect}
          />
        )}

        <ToastContainer />
      </div>
    </ToastProvider>
  );
};

export default App;
