import React, { useState, useEffect } from 'react';
import { productAPI, salesAPI } from '../services/api';

const Sales = () => {
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [showSaleForm, setShowSaleForm] = useState(false);
  const [showWasteForm, setShowWasteForm] = useState(false);
  const [saleForm, setSaleForm] = useState({
    product_id: '',
    quantity: '',
    sale_price: '',
    cost_price: '',
    customer_name: ''
  });
  const [wasteForm, setWasteForm] = useState({
    product_id: '',
    quantity: '',
    reason: 'expired',
    description: '',
    cost_impact: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, salesRes] = await Promise.all([
        productAPI.getAll(),
        salesAPI.getAll()
      ]);
      setProducts(productsRes.data);
      setSales(salesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSaleSubmit = async (e) => {
    e.preventDefault();
    try {
      await salesAPI.create(saleForm);
      fetchData();
      setSaleForm({ product_id: '', quantity: '', sale_price: '', cost_price: '', customer_name: '' });
      setShowSaleForm(false);
    } catch (error) {
      console.error('Error creating sale:', error);
    }
  };

  const handleWasteSubmit = async (e) => {
    e.preventDefault();
    try {
      await salesAPI.createWaste(wasteForm);
      fetchData();
      setWasteForm({ product_id: '', quantity: '', reason: 'expired', description: '', cost_impact: '' });
      setShowWasteForm(false);
    } catch (error) {
      console.error('Error creating waste:', error);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#333' }}>Sales & Export</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => {
              setShowWasteForm(false);
              setShowSaleForm(true);
            }}
            style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Record Sale
          </button>
          <button
            onClick={() => {
              setShowSaleForm(false);
              setShowWasteForm(true);
            }}
            style={{ padding: '0.5rem 1rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Record Waste
          </button>
        </div>
      </div>

      {/* Sale Form */}
      {showSaleForm && (
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Record Sale/Export</h3>
          <form onSubmit={handleSaleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <select
                value={saleForm.product_id}
                onChange={(e) => setSaleForm({ ...saleForm, product_id: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Product</option>
                {products.map(product => (
                  <option key={product.product_id} value={product.product_id}>
                    {product.product_name} (Stock: {product.current_stock})
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Quantity"
                value={saleForm.quantity}
                onChange={(e) => setSaleForm({ ...saleForm, quantity: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Sale Price per unit"
                value={saleForm.sale_price}
                onChange={(e) => setSaleForm({ ...saleForm, sale_price: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Cost Price per unit"
                value={saleForm.cost_price}
                onChange={(e) => setSaleForm({ ...saleForm, cost_price: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Customer Name"
                value={saleForm.customer_name}
                onChange={(e) => setSaleForm({ ...saleForm, customer_name: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Record Sale
              </button>
              <button type="button" onClick={() => {
                setShowSaleForm(false);
                setSaleForm({ product_id: '', quantity: '', sale_price: '', cost_price: '', customer_name: '' });
              }} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Waste Form */}
      {showWasteForm && (
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Record Waste</h3>
          <form onSubmit={handleWasteSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <select
                value={wasteForm.product_id}
                onChange={(e) => setWasteForm({ ...wasteForm, product_id: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Product</option>
                {products.map(product => (
                  <option key={product.product_id} value={product.product_id}>
                    {product.product_name} (Stock: {product.current_stock})
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Quantity"
                value={wasteForm.quantity}
                onChange={(e) => setWasteForm({ ...wasteForm, quantity: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <select
                value={wasteForm.reason}
                onChange={(e) => setWasteForm({ ...wasteForm, reason: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="expired">Expired</option>
                <option value="damaged">Damaged</option>
                <option value="defective">Defective</option>
                <option value="other">Other</option>
              </select>
              <input
                type="number"
                step="0.01"
                placeholder="Cost Impact"
                value={wasteForm.cost_impact}
                onChange={(e) => setWasteForm({ ...wasteForm, cost_impact: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <input
              type="text"
              placeholder="Description"
              value={wasteForm.description}
              onChange={(e) => setWasteForm({ ...wasteForm, description: e.target.value })}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '1rem' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Record Waste
              </button>
              <button type="button" onClick={() => {
                setShowWasteForm(false);
                setWasteForm({ product_id: '', quantity: '', reason: 'expired', description: '', cost_impact: '' });
              }} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Sales History */}
      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Sales History</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Date</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Product</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Quantity</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Sale Price</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Profit</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Customer</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((sale) => (
                <tr key={sale.sale_id}>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                    {new Date(sale.created_at).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{sale.product_name}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{sale.quantity}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>₹{sale.sale_price}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                    <span style={{ color: sale.profit >= 0 ? '#28a745' : '#dc3545', fontWeight: 'bold' }}>
                      ₹{sale.profit}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{sale.customer_name || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;