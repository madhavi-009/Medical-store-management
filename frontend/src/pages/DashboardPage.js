import React, { useEffect, useState } from 'react';
import api from '../services/api';

function DashboardPage() {
  const [stats, setStats] = useState({ totalMedicines: 0, totalCustomers: 0, totalSalesToday: 0 });

  useEffect(() => {
    api.get('/dashboard').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="card-grid">
        <div className="card">
          <h3>Total Medicines</h3>
          <p>{stats.totalMedicines}</p>
        </div>
        <div className="card">
          <h3>Total Customers</h3>
          <p>{stats.totalCustomers}</p>
        </div>
        <div className="card">
          <h3>Sales Today</h3>
          <p>{stats.totalSalesToday}</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
