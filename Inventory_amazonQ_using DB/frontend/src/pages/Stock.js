import React, { useState, useEffect } from 'react';
import { productAPI, stockAPI, variantAPI } from '../services/api';

const Stock = () => {
  const [products, setProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [movements, setMovements] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    product_id: '',
    variant_id: '',
    quantity: '',
    reason: '',
    type: 'in'
  });
  const [selectedProductVariants, setSelectedProductVariants] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, variantsRes, movementsRes] = await Promise.all([
        productAPI.getAll(),
        variantAPI.getAll(),
        stockAPI.getMovements()
      ]);
      setProducts(productsRes.data);
      setVariants(variantsRes.data);
      setMovements(movementsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleProductChange = (productId) => {
    setFormData({ ...formData, product_id: productId, variant_id: '' });
    const productVariants = variants.filter(v => v.product_id == productId);
    setSelectedProductVariants(productVariants);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const stockData = {
        product_id: formData.product_id,
        variant_id: formData.variant_id || null,
        quantity: parseInt(formData.quantity),
        reason: formData.reason
      };

      if (formData.type === 'in') {
        await stockAPI.addStock(stockData);
      } else {
        await stockAPI.removeStock(stockData);
      }

      fetchData();
      setFormData({ product_id: '', variant_id: '', quantity: '', reason: '', type: 'in' });
      setSelectedProductVariants([]);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#333' }}>Stock Management</h1>
        <button
          onClick={() => setShowForm(true)}
          style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Update Stock
        </button>
      </div>

      {showForm && (
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Stock Movement</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <select
                value={formData.product_id}
                onChange={(e) => handleProductChange(e.target.value)}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Product</option>
                {products.map(product => (
                  <option key={product.product_id} value={product.product_id}>
                    {product.product_name} (Total Stock: {product.total_stock})
                  </option>
                ))}
              </select>
              {selectedProductVariants.length > 0 && (
                <select
                  value={formData.variant_id}
                  onChange={(e) => setFormData({ ...formData, variant_id: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                >
                  <option value="">Select Variant (Optional)</option>
                  {selectedProductVariants.map(variant => (
                    <option key={variant.variant_id} value={variant.variant_id}>
                      {variant.variant_name}: {variant.variant_value} (Stock: {variant.current_stock})
                    </option>
                  ))}
                </select>
              )}
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="in">Stock In</option>
                <option value="out">Stock Out</option>
              </select>
              <input
                type="number"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
                min="1"
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <input
              type="text"
              placeholder="Reason for stock movement"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              required
              style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '1rem' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Update Stock
              </button>
              <button type="button" onClick={() => setShowForm(false)} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Current Stock Levels - Show Variants */}
      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Current Stock Levels</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Product</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Variant</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>SKU</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Current Stock</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Min Level</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {variants.map((variant) => (
                <tr key={variant.variant_id}>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{variant.product_name}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                    {variant.variant_name}: {variant.variant_value}
                  </td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{variant.sku}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6', fontWeight: 'bold' }}>
                    {variant.current_stock}
                  </td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{variant.min_stock_level}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      backgroundColor: variant.current_stock <= variant.min_stock_level ? '#fee' : '#e8f5e8',
                      color: variant.current_stock <= variant.min_stock_level ? '#c33' : '#388e3c'
                    }}>
                      {variant.current_stock <= variant.min_stock_level ? 'LOW STOCK' : 'NORMAL'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Movements History */}
      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Recent Stock Movements</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Date</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Product</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Type</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Quantity</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Reason</th>
                <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>User</th>
              </tr>
            </thead>
            <tbody>
              {movements.map((movement) => (
                <tr key={movement.movement_id}>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                    {new Date(movement.created_at).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{movement.product_name}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                    <span style={{
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      backgroundColor: movement.movement_type === 'in' ? '#e8f5e8' : '#fee',
                      color: movement.movement_type === 'in' ? '#388e3c' : '#c33'
                    }}>
                      {movement.movement_type.toUpperCase()}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{Math.abs(movement.quantity)}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{movement.reason}</td>
                  <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{movement.user_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Stock;