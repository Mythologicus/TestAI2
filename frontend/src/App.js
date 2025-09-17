import React from 'react';
import { BrowserRouter as Router, Route, Routes, NavLink } from 'react-router-dom';
import HealthCheck from './components/HealthCheck';
import HealthCheckSummary from './components/HealthCheckSummary';
import Items from './components/Items';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggler from './components/ThemeToggler';

const AppContent = () => {
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">Health Check</NavLink>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/summary">HealthCheck Summary</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/items">Items</NavLink>
              </li>
            </ul>
            <ThemeToggler />
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<HealthCheck />} />
        <Route path="/summary" element={<HealthCheckSummary />} />
        <Route path="/items" element={<Items />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
