'use client';

import { useState, useEffect } from 'react';

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    website: '',
    paymentTerms: '',
    notes: ''
  });

  useEffect(() => {
    loadSuppliers();
  }, []);

  useEffect(() => {
    filterSuppliers();
  }, [suppliers, searchTerm]);

  const loadSuppliers = () => {
    const savedSuppliers = JSON.parse(localStorage.getItem('suppliers') || '[]');
    if (savedSuppliers.length === 0) {
      // Initialize with sample data
      const sampleSuppliers = [
        {
          id: 1,
          name: 'PharmaCorp Distributors',
          contactPerson: 'Michael Johnson',
          phone: '555-0123',
          email: 'orders@pharmacorp.com',
          address: '123 Industrial Blvd, Medical City, MC 12345',
          website: 'www.pharmacorp.com',
          paymentTerms: 'Net 30',
          notes: 'Primary supplier for pain relief medications'
        },
        {
          id: 2,
          name: 'MediLab Supply Co.',
          contactPerson: 'Sarah Williams',
          phone: '555-0456',
          email: 'supply@medilab.com',
          address: '456 Healthcare Ave, Pharma Town, PT 67890',
          website: 'www.medilab.com',
          paymentTerms: 'Net 15',
          notes: 'Specializes in antibiotics and prescription drugs'
        },
        {
          id: 3,
          name: 'HealthPlus Wholesale',
          contactPerson: 'David Chen',
          phone: '555-0789',
          email: 'wholesale@healthplus.com',
          address: '789 Wellness St, Health City, HC 11111',
          website: 'www.healthplus.com',
          paymentTerms: 'Net 45',
          notes: 'Vitamins and supplements supplier'
        }
      ];
      localStorage.setItem('suppliers', JSON.stringify(sampleSuppliers));
      setSuppliers(sampleSuppliers);
    } else {
      setSuppliers(savedSuppliers);
    }
  };

  const filterSuppliers = () => {
    const filtered = suppliers.filter(supplier =>
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSuppliers(filtered);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSupplier = {
      ...formData,
      id: editingSupplier ? editingSupplier.id : Date.now()
    };

    let updatedSuppliers;
    if (editingSupplier) {
      updatedSuppliers = suppliers.map(supplier => 
        supplier.id === editingSupplier.id ? newSupplier : supplier
      );
    } else {
      updatedSuppliers = [...suppliers, newSupplier];
    }

    setSuppliers(updatedSuppliers);
    localStorage.setItem('suppliers', JSON.stringify(updatedSuppliers));
    
    resetForm();
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      contactPerson: supplier.contactPerson,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address,
      website: supplier.website,
      paymentTerms: supplier.paymentTerms,
      notes: supplier.notes
    });
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this supplier?')) {
      const updatedSuppliers = suppliers.filter(supplier => supplier.id !== id);
      setSuppliers(updatedSuppliers);
      localStorage.setItem('suppliers', JSON.stringify(updatedSuppliers));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      contactPerson: '',
      phone: '',
      email: '',
      address: '',
      website: '',
      paymentTerms: '',
      notes: ''
    });
    setEditingSupplier(null);
    setShowAddForm(false);
  };

  const getSupplierMedicines = (supplierName) => {
    const medicines = JSON.parse(localStorage.getItem('medicines') || '[]');
    return medicines.filter(med => med.manufacturer === supplierName);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Supplier Management</h1>
          <p className="text-gray-600">Manage your pharmacy suppliers</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary"
        >
          Add New Supplier
        </button>
      </div>

      {/* Search */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search suppliers by name, contact person, or email..."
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
              {editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Company Name *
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
                    Contact Person
                  </label>
                  <input
                    type="text"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({...formData, contactPerson: e.target.value})}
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
                    Website
                  </label>
                  <input
                    type="url"
                    placeholder="https://"
                    value={formData.website}
                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Payment Terms
                  </label>
                  <select
                    value={formData.paymentTerms}
                    onChange={(e) => setFormData({...formData, paymentTerms: e.target.value})}
                    className="input-field"
                  >
                    <option value="">Select payment terms</option>
                    <option value="Net 15">Net 15</option>
                    <option value="Net 30">Net 30</option>
                    <option value="Net 45">Net 45</option>
                    <option value="Net 60">Net 60</option>
                    <option value="COD">Cash on Delivery</option>
                    <option value="Prepaid">Prepaid</option>
                  </select>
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
                  Notes
                </label>
                <textarea
                  rows="3"
                  placeholder="Additional notes about the supplier"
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
                  {editingSupplier ? 'Update Supplier' : 'Add Supplier'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSuppliers.map((supplier) => {
          const suppliedMedicines = getSupplierMedicines(supplier.name);
          
          return (
            <div key={supplier.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{supplier.name}</h3>
                  {supplier.contactPerson && (
                    <p className="text-sm text-gray-600">Contact: {supplier.contactPerson}</p>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(supplier)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(supplier.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {supplier.phone && (
                  <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16">Phone:</span>
                    <span className="text-gray-600">{supplier.phone}</span>
                  </div>
                )}
                {supplier.email && (
                  <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16">Email:</span>
                    <span className="text-gray-600 truncate">{supplier.email}</span>
                  </div>
                )}
                {supplier.website && (
                  <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16">Website:</span>
                    <a 
                      href={supplier.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 truncate"
                    >
                      {supplier.website}
                    </a>
                  </div>
                )}
                {supplier.paymentTerms && (
                  <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16">Terms:</span>
                    <span className="text-gray-600">{supplier.paymentTerms}</span>
                  </div>
                )}
                {supplier.address && (
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Address:</span>
                    <span className="text-gray-600">{supplier.address}</span>
                  </div>
                )}
              </div>

              {/* Supplied Medicines Count */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Medicines Supplied:</span>
                  <span className="font-semibold">{suppliedMedicines.length}</span>
                </div>
                {suppliedMedicines.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500">Recent supplies:</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {suppliedMedicines.slice(0, 3).map((med, index) => (
                        <span key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {med.name}
                        </span>
                      ))}
                      {suppliedMedicines.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{suppliedMedicines.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {supplier.notes && (
                <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                  <p className="text-xs text-gray-700">
                    <span className="font-medium">Notes:</span> {supplier.notes}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 btn-secondary text-sm py-2">
                  Contact
                </button>
                <button className="flex-1 btn-secondary text-sm py-2">
                  New Order
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSuppliers.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No suppliers found
        </div>
      )}
    </div>
  );
}