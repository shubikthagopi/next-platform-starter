'use client';

import { useState, useEffect } from 'react';

export default function Sales() {
  const [medicines, setMedicines] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [sales, setSales] = useState([]);
  const [showSalesHistory, setShowSalesHistory] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterMedicines();
  }, [medicines, searchTerm]);

  const loadData = () => {
    const savedMedicines = JSON.parse(localStorage.getItem('medicines') || '[]');
    const savedCustomers = JSON.parse(localStorage.getItem('customers') || '[]');
    const savedSales = JSON.parse(localStorage.getItem('sales') || '[]');
    
    setMedicines(savedMedicines);
    setCustomers(savedCustomers);
    setSales(savedSales);

    // Initialize with sample customers if none exist
    if (savedCustomers.length === 0) {
      const sampleCustomers = [
        { id: 1, name: 'John Doe', phone: '123-456-7890', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', phone: '098-765-4321', email: 'jane@example.com' },
        { id: 3, name: 'Walk-in Customer', phone: '', email: '' }
      ];
      localStorage.setItem('customers', JSON.stringify(sampleCustomers));
      setCustomers(sampleCustomers);
    }
  };

  const filterMedicines = () => {
    const filtered = medicines.filter(medicine =>
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      medicine.quantity > 0
    );
    setFilteredMedicines(filtered);
  };

  const addToCart = (medicine) => {
    const existingItem = cart.find(item => item.id === medicine.id);
    if (existingItem) {
      if (existingItem.quantity < medicine.quantity) {
        setCart(cart.map(item =>
          item.id === medicine.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ));
      } else {
        alert('Not enough stock available');
      }
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }]);
    }
  };

  const updateCartQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      const medicine = medicines.find(med => med.id === id);
      if (newQuantity <= medicine.quantity) {
        setCart(cart.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        ));
      } else {
        alert('Not enough stock available');
      }
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.sellingPrice * item.quantity), 0);
  };

  const processSale = () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    if (!selectedCustomer) {
      alert('Please select a customer');
      return;
    }

    const customer = customers.find(c => c.id === parseInt(selectedCustomer));
    const saleId = Date.now();
    const saleDate = new Date().toISOString();
    
    const newSale = {
      id: saleId,
      customerId: customer.id,
      customerName: customer.name,
      items: cart,
      total: calculateTotal(),
      date: saleDate
    };

    // Update medicine quantities
    const updatedMedicines = medicines.map(medicine => {
      const cartItem = cart.find(item => item.id === medicine.id);
      if (cartItem) {
        return { ...medicine, quantity: medicine.quantity - cartItem.quantity };
      }
      return medicine;
    });

    // Save updated data
    const updatedSales = [...sales, newSale];
    localStorage.setItem('medicines', JSON.stringify(updatedMedicines));
    localStorage.setItem('sales', JSON.stringify(updatedSales));
    
    setMedicines(updatedMedicines);
    setSales(updatedSales);
    setCart([]);
    setSelectedCustomer('');
    
    alert(`Sale completed! Total: $${calculateTotal().toFixed(2)}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales & Billing</h1>
          <p className="text-gray-600">Process sales and manage billing</p>
        </div>
        <button
          onClick={() => setShowSalesHistory(!showSalesHistory)}
          className="btn-secondary"
        >
          {showSalesHistory ? 'Hide Sales History' : 'View Sales History'}
        </button>
      </div>

      {showSalesHistory ? (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales History</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="table-header">Sale ID</th>
                  <th className="table-header">Customer</th>
                  <th className="table-header">Date</th>
                  <th className="table-header">Items</th>
                  <th className="table-header">Total</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sales.slice().reverse().map((sale) => (
                  <tr key={sale.id}>
                    <td className="table-cell">#{sale.id}</td>
                    <td className="table-cell">{sale.customerName}</td>
                    <td className="table-cell">{new Date(sale.date).toLocaleDateString()}</td>
                    <td className="table-cell">{sale.items.length} items</td>
                    <td className="table-cell font-semibold">${sale.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {sales.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No sales recorded yet
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Medicine Selection */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Medicines</h3>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {filteredMedicines.map((medicine) => (
                  <div key={medicine.id} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900">{medicine.name}</h4>
                    <p className="text-sm text-gray-600">{medicine.category}</p>
                    <p className="text-sm text-gray-600">Stock: {medicine.quantity}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="font-semibold text-green-600">
                        ${medicine.sellingPrice.toFixed(2)}
                      </span>
                      <button
                        onClick={() => addToCart(medicine)}
                        disabled={medicine.quantity === 0}
                        className={`px-3 py-1 text-sm rounded ${
                          medicine.quantity === 0
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              {filteredMedicines.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No medicines found
                </div>
              )}
            </div>
          </div>

          {/* Cart and Checkout */}
          <div className="space-y-6">
            {/* Customer Selection */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer</h3>
              <select
                value={selectedCustomer}
                onChange={(e) => setSelectedCustomer(e.target.value)}
                className="input-field"
              >
                <option value="">Select Customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Cart */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Cart</h3>
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Cart is empty</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                        <p className="text-xs text-gray-600">${item.sellingPrice.toFixed(2)} each</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded text-sm"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center bg-gray-200 rounded text-sm"
                        >
                          +
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-800 text-sm ml-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-lg">Total:</span>
                      <span className="font-bold text-xl text-green-600">
                        ${calculateTotal().toFixed(2)}
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={processSale}
                    disabled={!selectedCustomer || cart.length === 0}
                    className={`w-full py-3 rounded-lg font-medium ${
                      !selectedCustomer || cart.length === 0
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    Process Sale
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}