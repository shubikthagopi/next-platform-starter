'use client';

import { useState, useEffect } from 'react';

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    dateOfBirth: '',
    allergies: '',
    notes: ''
  });

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    filterCustomers();
  }, [customers, searchTerm]);

  const loadCustomers = () => {
    const savedCustomers = JSON.parse(localStorage.getItem('customers') || '[]');
    if (savedCustomers.length === 0) {
      // Initialize with sample data
      const sampleCustomers = [
        {
          id: 1,
          name: 'John Doe',
          phone: '123-456-7890',
          email: 'john@example.com',
          address: '123 Main St, City, State 12345',
          dateOfBirth: '1985-06-15',
          allergies: 'Penicillin',
          notes: 'Regular customer'
        },
        {
          id: 2,
          name: 'Jane Smith',
          phone: '098-765-4321',
          email: 'jane@example.com',
          address: '456 Oak Ave, City, State 12345',
          dateOfBirth: '1990-03-22',
          allergies: 'None known',
          notes: 'Prefers generic medications'
        },
        {
          id: 3,
          name: 'Walk-in Customer',
          phone: '',
          email: '',
          address: '',
          dateOfBirth: '',
          allergies: '',
          notes: 'Default customer for walk-in sales'
        }
      ];
      localStorage.setItem('customers', JSON.stringify(sampleCustomers));
      setCustomers(sampleCustomers);
    } else {
      setCustomers(savedCustomers);
    }
  };

  const filterCustomers = () => {
    const filtered = customers.filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCustomers(filtered);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCustomer = {
      ...formData,
      id: editingCustomer ? editingCustomer.id : Date.now()
    };

    let updatedCustomers;
    if (editingCustomer) {
      updatedCustomers = customers.map(customer => 
        customer.id === editingCustomer.id ? newCustomer : customer
      );
    } else {
      updatedCustomers = [...customers, newCustomer];
    }

    setCustomers(updatedCustomers);
    localStorage.setItem('customers', JSON.stringify(updatedCustomers));
    
    resetForm();
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: customer.address,
      dateOfBirth: customer.dateOfBirth,
      allergies: customer.allergies,
      notes: customer.notes
    });
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      const updatedCustomers = customers.filter(customer => customer.id !== id);
      setCustomers(updatedCustomers);
      localStorage.setItem('customers', JSON.stringify(updatedCustomers));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      dateOfBirth: '',
      allergies: '',
      notes: ''
    });
    setEditingCustomer(null);
    setShowAddForm(false);
  };

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return 'N/A';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getCustomerPurchaseHistory = (customerId) => {
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    return sales.filter(sale => sale.customerId === customerId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Management</h1>
          <p className="text-gray-600">Manage your pharmacy customers</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary"
        >
          Add New Customer
        </button>
      </div>

      {/* Search */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search customers by name, phone, or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">
              {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Known Allergies
                </label>
                <input
                  type="text"
                  placeholder="e.g., Penicillin, Aspirin"
                  value={formData.allergies}
                  onChange={(e) => setFormData({...formData, allergies: e.target.value})}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <textarea
                  rows="3"
                  placeholder="Additional notes about the customer"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="input-field"
                />
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingCustomer ? 'Update Customer' : 'Add Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => {
          const purchaseHistory = getCustomerPurchaseHistory(customer.id);
          const totalSpent = purchaseHistory.reduce((sum, sale) => sum + sale.total, 0);
          
          return (
            <div key={customer.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{customer.name}</h3>
                  {customer.dateOfBirth && (
                    <p className="text-sm text-gray-600">Age: {calculateAge(customer.dateOfBirth)}</p>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(customer)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(customer.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {customer.phone && (
                  <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-20">Phone:</span>
                    <span className="text-gray-600">{customer.phone}</span>
                  </div>
                )}
                {customer.email && (
                  <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-20">Email:</span>
                    <span className="text-gray-600 truncate">{customer.email}</span>
                  </div>
                )}
                {customer.address && (
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-20 flex-shrink-0">Address:</span>
                    <span className="text-gray-600">{customer.address}</span>
                  </div>
                )}
                {customer.allergies && (
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-20 flex-shrink-0">Allergies:</span>
                    <span className="text-red-600 font-medium">{customer.allergies}</span>
                  </div>
                )}
              </div>

              {/* Purchase Summary */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Total Purchases:</span>
                  <span className="font-semibold">{purchaseHistory.length}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Total Spent:</span>
                  <span className="font-semibold text-green-600">${totalSpent.toFixed(2)}</span>
                </div>
              </div>

              {customer.notes && (
                <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                  <p className="text-xs text-gray-700">
                    <span className="font-medium">Notes:</span> {customer.notes}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No customers found
        </div>
      )}
    </div>
  );
}