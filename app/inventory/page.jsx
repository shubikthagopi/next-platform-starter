'use client';

import { useState, useEffect } from 'react';

export default function Inventory() {
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    manufacturer: '',
    batchNumber: '',
    expiryDate: '',
    quantity: '',
    minQuantity: '',
    unitPrice: '',
    sellingPrice: ''
  });

  useEffect(() => {
    loadMedicines();
  }, []);

  useEffect(() => {
    filterMedicines();
  }, [medicines, searchTerm]);

  const loadMedicines = () => {
    const savedMedicines = JSON.parse(localStorage.getItem('medicines') || '[]');
    if (savedMedicines.length === 0) {
      // Initialize with sample data
      const sampleMedicines = [
        {
          id: 1,
          name: 'Paracetamol 500mg',
          category: 'Pain Relief',
          manufacturer: 'PharmaCorp',
          batchNumber: 'PC001',
          expiryDate: '2025-12-31',
          quantity: 150,
          minQuantity: 20,
          unitPrice: 0.50,
          sellingPrice: 1.00
        },
        {
          id: 2,
          name: 'Amoxicillin 250mg',
          category: 'Antibiotic',
          manufacturer: 'MediLab',
          batchNumber: 'ML002',
          expiryDate: '2025-08-15',
          quantity: 80,
          minQuantity: 15,
          unitPrice: 1.20,
          sellingPrice: 2.50
        },
        {
          id: 3,
          name: 'Vitamin C 1000mg',
          category: 'Vitamin',
          manufacturer: 'HealthPlus',
          batchNumber: 'HP003',
          expiryDate: '2026-03-20',
          quantity: 5,
          minQuantity: 25,
          unitPrice: 0.80,
          sellingPrice: 1.50
        }
      ];
      localStorage.setItem('medicines', JSON.stringify(sampleMedicines));
      setMedicines(sampleMedicines);
    } else {
      setMedicines(savedMedicines);
    }
  };

  const filterMedicines = () => {
    const filtered = medicines.filter(medicine =>
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMedicines(filtered);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMedicine = {
      ...formData,
      id: editingMedicine ? editingMedicine.id : Date.now(),
      quantity: parseInt(formData.quantity),
      minQuantity: parseInt(formData.minQuantity),
      unitPrice: parseFloat(formData.unitPrice),
      sellingPrice: parseFloat(formData.sellingPrice)
    };

    let updatedMedicines;
    if (editingMedicine) {
      updatedMedicines = medicines.map(med => 
        med.id === editingMedicine.id ? newMedicine : med
      );
    } else {
      updatedMedicines = [...medicines, newMedicine];
    }

    setMedicines(updatedMedicines);
    localStorage.setItem('medicines', JSON.stringify(updatedMedicines));
    
    resetForm();
  };

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);
    setFormData({
      name: medicine.name,
      category: medicine.category,
      manufacturer: medicine.manufacturer,
      batchNumber: medicine.batchNumber,
      expiryDate: medicine.expiryDate,
      quantity: medicine.quantity.toString(),
      minQuantity: medicine.minQuantity.toString(),
      unitPrice: medicine.unitPrice.toString(),
      sellingPrice: medicine.sellingPrice.toString()
    });
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      const updatedMedicines = medicines.filter(med => med.id !== id);
      setMedicines(updatedMedicines);
      localStorage.setItem('medicines', JSON.stringify(updatedMedicines));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      manufacturer: '',
      batchNumber: '',
      expiryDate: '',
      quantity: '',
      minQuantity: '',
      unitPrice: '',
      sellingPrice: ''
    });
    setEditingMedicine(null);
    setShowAddForm(false);
  };

  const getStockStatus = (medicine) => {
    if (medicine.quantity <= medicine.minQuantity) {
      return { status: 'Low Stock', color: 'text-red-600 bg-red-100' };
    } else if (medicine.quantity <= medicine.minQuantity * 2) {
      return { status: 'Medium Stock', color: 'text-yellow-600 bg-yellow-100' };
    } else {
      return { status: 'Good Stock', color: 'text-green-600 bg-green-100' };
    }
  };

  const isExpiringSoon = (expiryDate) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const monthFromNow = new Date(today.getTime() + (30 * 24 * 60 * 60 * 1000));
    return expiry <= monthFromNow && expiry > today;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
          <p className="text-gray-600">Manage your medicine inventory</p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="btn-primary"
        >
          Add New Medicine
        </button>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search medicines..."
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
              {editingMedicine ? 'Edit Medicine' : 'Add New Medicine'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Medicine Name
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
                    Category
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Manufacturer
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.manufacturer}
                    onChange={(e) => setFormData({...formData, manufacturer: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Batch Number
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.batchNumber}
                    onChange={(e) => setFormData({...formData, batchNumber: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.quantity}
                    onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Quantity
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.minQuantity}
                    onChange={(e) => setFormData({...formData, minQuantity: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Unit Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.unitPrice}
                    onChange={(e) => setFormData({...formData, unitPrice: e.target.value})}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Selling Price ($)
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={formData.sellingPrice}
                    onChange={(e) => setFormData({...formData, sellingPrice: e.target.value})}
                    className="input-field"
                  />
                </div>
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
                  {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Medicines Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Name</th>
                <th className="table-header">Category</th>
                <th className="table-header">Manufacturer</th>
                <th className="table-header">Batch</th>
                <th className="table-header">Expiry</th>
                <th className="table-header">Quantity</th>
                <th className="table-header">Status</th>
                <th className="table-header">Unit Price</th>
                <th className="table-header">Selling Price</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredMedicines.map((medicine) => {
                const stockStatus = getStockStatus(medicine);
                const expiringSoon = isExpiringSoon(medicine.expiryDate);
                
                return (
                  <tr key={medicine.id}>
                    <td className="table-cell font-medium">{medicine.name}</td>
                    <td className="table-cell">{medicine.category}</td>
                    <td className="table-cell">{medicine.manufacturer}</td>
                    <td className="table-cell">{medicine.batchNumber}</td>
                    <td className={`table-cell ${expiringSoon ? 'text-red-600 font-medium' : ''}`}>
                      {new Date(medicine.expiryDate).toLocaleDateString()}
                      {expiringSoon && <span className="text-xs block">Expiring Soon!</span>}
                    </td>
                    <td className="table-cell">{medicine.quantity}</td>
                    <td className="table-cell">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${stockStatus.color}`}>
                        {stockStatus.status}
                      </span>
                    </td>
                    <td className="table-cell">${medicine.unitPrice.toFixed(2)}</td>
                    <td className="table-cell">${medicine.sellingPrice.toFixed(2)}</td>
                    <td className="table-cell">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(medicine)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(medicine.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredMedicines.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No medicines found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}