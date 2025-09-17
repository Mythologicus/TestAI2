import React, { useState, useEffect } from 'react';

const HealthCheck = () => {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/healthcheck')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => setHealth(data))
      .catch(error => setError(error.toString()));
  }, []);

  return (
    <div className="container mt-5">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Application Health Status</h2>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">Error: {error}</div>}
          {health ? (
            <ul className="list-group list-group-flush">
              <li className="list-group-item d-flex justify-content-between align-items-center">
                <span><i className="fas fa-check-circle text-success me-2"></i>Status</span>
                <span className="badge bg-success">{health.status}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center">
                <span><i className="fas fa-database me-2"></i>Database</span>
                <span className="badge bg-success">{health.database}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center">
                <span><i className="fas fa-clock me-2"></i>Timestamp</span>
                <span>{new Date(health.timestamp).toLocaleString()}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center">
                <span><i className="fas fa-server me-2"></i>Uptime</span>
                <span>{health.uptime}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center">
                <span><i className="fas fa-memory me-2"></i>Memory Usage</span>
                <div>
                  <span className="me-3">Used: {health.memory.used}</span>
                  <span>Free: {health.memory.free}</span>
                </div>
              </li>
              <li className="list-group-item d-flex justify-content-between align-items-center">
                <span><i class="fas fa-list-ol me-2"></i>Items in Database</span>
                <span className="badge bg-info">{health.itemsCount}</span>
              </li>
            </ul>
          ) : (
            <div className="d-flex justify-content-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthCheck;
