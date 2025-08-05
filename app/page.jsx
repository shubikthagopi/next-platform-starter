'use client';

import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalMedicines: 0,
    lowStockItems: 0,
    todaySales: 0,
    totalCustomers: 0,
    expiringSoon: 0,
    monthlyRevenue: 0
  });

  const [recentSales, setRecentSales] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);

  useEffect(() => {
    // Load data from localStorage or initialize with sample data
    const medicines = JSON.parse(localStorage.getItem('medicines') || '[]');
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');

    // Calculate stats
    const lowStock = medicines.filter(med => med.quantity <= med.minQuantity);
    const todaySales = sales.filter(sale => {
      const today = new Date().toDateString();
      return new Date(sale.date).toDateString() === today;
    }).reduce((sum, sale) => sum + sale.total, 0);

    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    const monthlyRevenue = sales.filter(sale => {
      const saleDate = new Date(sale.date);
      return saleDate.getMonth() === thisMonth && saleDate.getFullYear() === thisYear;
    }).reduce((sum, sale) => sum + sale.total, 0);

    const expiringSoon = medicines.filter(med => {
      const expiryDate = new Date(med.expiryDate);
      const today = new Date();
      const monthFromNow = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000));
      return expiryDate <= monthFromNow && expiryDate > today;
    });

    setStats({
      totalMedicines: medicines.length,
      lowStockItems: lowStock.length,
      todaySales: todaySales,
      totalCustomers: customers.length,
      expiringSoon: expiringSoon.length,
      monthlyRevenue: monthlyRevenue
    });

    setRecentSales(sales.slice(-5).reverse());
    setLowStockItems(lowStock.slice(0, 5));
  }, []);

  const StatCard = ({ title, value, icon, color = "blue" }) => (
    <div className="card">
      <div className="flex items-center">
        <div className={`p-3 rounded-full bg-${color}-100 text-${color}-600 mr-4`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to your pharmacy management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Medicines"
          value={stats.totalMedicines}
          icon={<span className="text-xl">💊</span>}
          color="blue"
        />
        <StatCard
          title="Low Stock Items"
          value={stats.lowStockItems}
          icon={<span className="text-xl">⚠️</span>}
          color="orange"
        />
        <StatCard
          title="Today's Sales"
          value={`$${stats.todaySales.toFixed(2)}`}
          icon={<span className="text-xl">💰</span>}
          color="green"
        />
        <StatCard
          title="Total Customers"
          value={stats.totalCustomers}
          icon={<span className="text-xl">👥</span>}
          color="purple"
        />
        <StatCard
          title="Expiring Soon"
          value={stats.expiringSoon}
          icon={<span className="text-xl">⏰</span>}
          color="red"
        />
        <StatCard
          title="Monthly Revenue"
          value={`$${stats.monthlyRevenue.toFixed(2)}`}
          icon={<span className="text-xl">📈</span>}
          color="indigo"
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Sales */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Sales</h3>
          {recentSales.length > 0 ? (
            <div className="space-y-3">
              {recentSales.map((sale, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Sale #{sale.id}</p>
                    <p className="text-sm text-gray-600">{sale.customerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">${sale.total.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">{new Date(sale.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No recent sales</p>
          )}
        </div>

        {/* Low Stock Alerts */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Low Stock Alerts</h3>
          {lowStockItems.length > 0 ? (
            <div className="space-y-3">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-red-600">{item.quantity} left</p>
                    <p className="text-xs text-gray-500">Min: {item.minQuantity}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">All items are well stocked</p>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a href="/sales" className="btn-primary text-center block">
            New Sale
          </a>
          <a href="/inventory" className="btn-secondary text-center block">
            Add Medicine
          </a>
          <a href="/customers" className="btn-secondary text-center block">
            Add Customer
          </a>
          <a href="/reports" className="btn-secondary text-center block">
            View Reports
          </a>
        </div>
      </div>
    </div>
  );
}
