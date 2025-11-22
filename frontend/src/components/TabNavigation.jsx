import React from 'react';
import './TabNavigation.css';

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'text', label: 'Text Anonymization', icon: '📝' },
    { id: 'files', label: 'File Upload', icon: '📁' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' }
  ];

  return (
    <nav className="tab-nav">
      <div className="tab-nav__container">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-nav__button ${activeTab === tab.id ? 'tab-nav__button--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-nav__icon">{tab.icon}</span>
            <span className="tab-nav__label">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default TabNavigation;
