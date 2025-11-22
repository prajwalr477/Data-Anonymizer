import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './components/Header';
import TabNavigation from './components/TabNavigation';
import TextAnonymize from './pages/TextAnonymize';
import FileAnonymize from './pages/FileAnonymize';
import Dashboard from './pages/Dashboard';
import Toast from './components/Toast';
import './styles/global.css';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('text');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'text':
        return <TextAnonymize showToast={showToast} />;
      case 'files':
        return <FileAnonymize showToast={showToast} />;
      case 'dashboard':
        return <Dashboard showToast={showToast} />;
      default:
        return <TextAnonymize showToast={showToast} />;
    }
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="app__content">
          {renderContent()}
        </main>
        <footer className="app__footer">
          <p>Privacy Guard © 2024 | All processing happens locally</p>
        </footer>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </div>
    </Router>
  );
};

export default App;
