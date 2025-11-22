import React, { useState, useEffect } from 'react';
import { getStats } from '../services/anonymizeService';
import './Dashboard.css';

const Dashboard = ({ showToast }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const data = await getStats();
      setStats(data);
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard__loading">
          <div className="spinner"></div>
          <p>Loading statistics...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="dashboard">
        <div className="dashboard__empty">
          <p>No data available yet. Start anonymizing to see statistics!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard__header">
        <h2>Dashboard</h2>
        <p>Overview of anonymization activities</p>
      </div>

      <div className="dashboard__stats-grid">
        <div className="stat-card">
          <div className="stat-card__icon">📊</div>
          <div className="stat-card__content">
            <h3>{stats.totalAnonymizations || 0}</h3>
            <p>Total Anonymizations</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon">🔒</div>
          <div className="stat-card__content">
            <h3>{stats.totalPIIDetected || 0}</h3>
            <p>PII Entities Detected</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-card__icon">📁</div>
          <div className="stat-card__content">
            <h3>{stats.filesProcessed || 0}</h3>
            <p>Files Processed</p>
          </div>
        </div>
      </div>

      {Object.keys(stats.piiTypeCounts || {}).length > 0 && (
        <div className="dashboard__chart">
          <h3>PII Type Distribution</h3>
          <div className="chart-bars">
            {Object.entries(stats.piiTypeCounts).map(([type, count]) => {
              const maxCount = Math.max(...Object.values(stats.piiTypeCounts));
              const percentage = (count / maxCount) * 100;
              
              return (
                <div key={type} className="chart-bar">
                  <div className="chart-bar__label">
                    {type.replace(/_/g, ' ').toUpperCase()}
                  </div>
                  <div className="chart-bar__container">
                    <div 
                      className="chart-bar__fill"
                      style={{ width: `${percentage}%` }}
                    >
                      <span className="chart-bar__count">{count}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {stats.recentActivity && stats.recentActivity.length > 0 && (
        <div className="dashboard__activity">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {stats.recentActivity.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className="activity-item__icon">
                  {activity.type === 'file' ? '📄' : '📝'}
                </div>
                <div className="activity-item__content">
                  <p className="activity-item__title">
                    {activity.fileName || 'Text Anonymization'}
                  </p>
                  <p className="activity-item__meta">
                    {activity.totalPIICount} PII detected • 
                    {new Date(activity.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className={`activity-item__status activity-item__status--${activity.status}`}>
                  {activity.status === 'success' ? '✓' : '✕'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
