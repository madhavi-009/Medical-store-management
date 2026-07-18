import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MedicinesPage from './pages/MedicinesPage';
import CustomersPage from './pages/CustomersPage';
import SalesPage from './pages/SalesPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <nav className="navbar">
          <h2>Medical Store</h2>
          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/medicines">Medicines</Link>
            <Link to="/customers">Customers</Link>
            <Link to="/sales">Sales</Link>
          </div>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/medicines" element={<MedicinesPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/sales" element={<SalesPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
