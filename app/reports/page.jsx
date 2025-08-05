'use client';

import { useState, useEffect } from 'react';

export default function Reports() {
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0]
  });
  const [activeTab, setActiveTab] = useState('sales');
  const [reportData, setReportData] = useState({
    sales: [],
    medicines: [],
    customers: [],
    suppliers: []
  });

  useEffect(() => {
    loadReportData();
  }, [dateRange]);

  const loadReportData = () => {
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    const medicines = JSON.parse(localStorage.getItem('medicines') || '[]');
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    const suppliers = JSON.parse(localStorage.getItem('suppliers') || '[]');

    // Filter sales by date range
    const filteredSales = sales.filter(sale => {
      const saleDate = new Date(sale.date);
      return saleDate >= new Date(dateRange.startDate) && saleDate <= new Date(dateRange.endDate);
    });

    setReportData({
      sales: filteredSales,
      medicines,
      customers,
      suppliers
    });
  };

  const calculateSalesMetrics = () => {
    const { sales } = reportData;
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalTransactions = sales.length;
    const averageTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;
    
    // Top selling medicines
    const medicinesSold = {};
    sales.forEach(sale => {
      sale.items.forEach(item => {
        if (medicinesSold[item.name]) {
          medicinesSold[item.name] += item.quantity;
        } else {
          medicinesSold[item.name] = item.quantity;
        }
      });
    });
    
    const topMedicines = Object.entries(medicinesSold)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5);

    // Daily sales
    const dailySales = {};
    sales.forEach(sale => {
      const date = new Date(sale.date).toDateString();
      if (dailySales[date]) {
        dailySales[date] += sale.total;
      } else {
        dailySales[date] = sale.total;
      }
    });

    return {
      totalRevenue,
      totalTransactions,
      averageTransaction,
      topMedicines,
      dailySales
    };
  };

  const calculateInventoryMetrics = () => {
    const { medicines } = reportData;
    const totalMedicines = medicines.length;
    const totalValue = medicines.reduce((sum, med) => sum + (med.quantity * med.unitPrice), 0);
    const lowStockItems = medicines.filter(med => med.quantity <= med.minQuantity);
    const expiringSoon = medicines.filter(med => {
      const expiryDate = new Date(med.expiryDate);
      const today = new Date();
      const monthFromNow = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000));
      return expiryDate <= monthFromNow && expiryDate > today;
    });

    // Category breakdown
    const categoryBreakdown = {};
    medicines.forEach(med => {
      if (categoryBreakdown[med.category]) {
        categoryBreakdown[med.category]++;
      } else {
        categoryBreakdown[med.category] = 1;
      }
    });

    return {
      totalMedicines,
      totalValue,
      lowStockItems: lowStockItems.length,
      expiringSoon: expiringSoon.length,
      categoryBreakdown
    };
  };

  const calculateCustomerMetrics = () => {
    const { customers, sales } = reportData;
    const totalCustomers = customers.length;
    
    // Customer purchase analysis
    const customerPurchases = {};
    sales.forEach(sale => {
      if (customerPurchases[sale.customerId]) {
        customerPurchases[sale.customerId].count++;
        customerPurchases[sale.customerId].total += sale.total;
      } else {
        customerPurchases[sale.customerId] = {
          name: sale.customerName,
          count: 1,
          total: sale.total
        };
      }
    });

    const topCustomers = Object.entries(customerPurchases)
      .sort(([,a], [,b]) => b.total - a.total)
      .slice(0, 5);

    return {
      totalCustomers,
      activeCustomers: Object.keys(customerPurchases).length,
      topCustomers
    };
  };

  const salesMetrics = calculateSalesMetrics();
  const inventoryMetrics = calculateInventoryMetrics();
  const customerMetrics = calculateCustomerMetrics();

  const tabs = [
    { id: 'sales', name: 'Sales Report', icon: '💰' },
    { id: 'inventory', name: 'Inventory Report', icon: '📦' },
    { id: 'customers', name: 'Customer Report', icon: '👥' },
    { id: 'financial', name: 'Financial Summary', icon: '📊' }
  ];

  const MetricCard = ({ title, value, subtitle, color = 'blue' }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
          <p className="text-gray-600">Comprehensive pharmacy reports and insights</p>
        </div>
      </div>

      {/* Date Range Selector */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start Date
            </label>
            <input
              type="date"
              value={dateRange.startDate}
              onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End Date
            </label>
            <input
              type="date"
              value={dateRange.endDate}
              onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
              className="input-field"
            />
          </div>
          <button
            onClick={loadReportData}
            className="btn-primary"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Report Content */}
      {activeTab === 'sales' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MetricCard
              title="Total Revenue"
              value={`$${salesMetrics.totalRevenue.toFixed(2)}`}
              color="green"
            />
            <MetricCard
              title="Total Transactions"
              value={salesMetrics.totalTransactions}
              color="blue"
            />
            <MetricCard
              title="Average Transaction"
              value={`$${salesMetrics.averageTransaction.toFixed(2)}`}
              color="purple"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Selling Medicines */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Selling Medicines</h3>
              {salesMetrics.topMedicines.length > 0 ? (
                <div className="space-y-3">
                  {salesMetrics.topMedicines.map(([name, quantity], index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{name}</span>
                      <span className="text-gray-600">{quantity} units</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No sales data available</p>
              )}
            </div>

            {/* Recent Sales */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Sales</h3>
              {reportData.sales.length > 0 ? (
                <div className="space-y-3">
                  {reportData.sales.slice(-5).reverse().map((sale) => (
                    <div key={sale.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                      <div>
                        <p className="font-medium">Sale #{sale.id}</p>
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
                <p className="text-gray-500">No sales data available</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <MetricCard
              title="Total Medicines"
              value={inventoryMetrics.totalMedicines}
              color="blue"
            />
            <MetricCard
              title="Inventory Value"
              value={`$${inventoryMetrics.totalValue.toFixed(2)}`}
              color="green"
            />
            <MetricCard
              title="Low Stock Items"
              value={inventoryMetrics.lowStockItems}
              color="red"
            />
            <MetricCard
              title="Expiring Soon"
              value={inventoryMetrics.expiringSoon}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Breakdown */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Medicine Categories</h3>
              <div className="space-y-3">
                {Object.entries(inventoryMetrics.categoryBreakdown).map(([category, count]) => (
                  <div key={category} className="flex justify-between items-center">
                    <span className="font-medium">{category}</span>
                    <span className="text-gray-600">{count} medicines</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stock Alerts */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Alerts</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                  <span className="text-sm">Low Stock Items</span>
                  <span className="text-red-600 font-semibold">{inventoryMetrics.lowStockItems}</span>
                </div>
                <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                  <span className="text-sm">Expiring Soon</span>
                  <span className="text-orange-600 font-semibold">{inventoryMetrics.expiringSoon}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MetricCard
              title="Total Customers"
              value={customerMetrics.totalCustomers}
              color="blue"
            />
            <MetricCard
              title="Active Customers"
              value={customerMetrics.activeCustomers}
              subtitle="Made purchases in selected period"
              color="green"
            />
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Customers by Revenue</h3>
            {customerMetrics.topCustomers.length > 0 ? (
              <div className="space-y-3">
                {customerMetrics.topCustomers.map(([customerId, data], index) => (
                  <div key={customerId} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-medium">{data.name}</p>
                      <p className="text-sm text-gray-600">{data.count} purchases</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">${data.total.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No customer data available</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'financial' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MetricCard
              title="Total Revenue"
              value={`$${salesMetrics.totalRevenue.toFixed(2)}`}
              color="green"
            />
            <MetricCard
              title="Inventory Value"
              value={`$${inventoryMetrics.totalValue.toFixed(2)}`}
              color="blue"
            />
            <MetricCard
              title="Average Daily Sales"
              value={`$${(salesMetrics.totalRevenue / Math.max(Object.keys(salesMetrics.dailySales).length, 1)).toFixed(2)}`}
              color="purple"
            />
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Revenue Breakdown</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Sales</span>
                    <span className="font-semibold">${salesMetrics.totalRevenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Number of Transactions</span>
                    <span className="font-semibold">{salesMetrics.totalTransactions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Average Transaction Value</span>
                    <span className="font-semibold">${salesMetrics.averageTransaction.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Inventory Overview</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Inventory Value</span>
                    <span className="font-semibold">${inventoryMetrics.totalValue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Products</span>
                    <span className="font-semibold">{inventoryMetrics.totalMedicines}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Stock Alerts</span>
                    <span className="font-semibold text-red-600">{inventoryMetrics.lowStockItems + inventoryMetrics.expiringSoon}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}