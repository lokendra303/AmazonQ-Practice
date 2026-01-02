import React, { useState, useEffect } from 'react';
import { productAPI, variantAPI } from '../services/api';

const Variants = () => {
  const [products, setProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    product_id: '',
    variant_name: 'Size',
    variant_value: '',
    sku: '',
    price: '',
    cost_price: '',
    min_stock_level: '0'
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, variantsRes] = await Promise.all([
        productAPI.getAll(),
        variantAPI.getAll()
      ]);
      setProducts(productsRes.data);
      setVariants(variantsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await variantAPI.create(formData);
      fetchData();
      setFormData({
        product_id: '',
        variant_name: 'Size',
        variant_value: '',
        sku: '',
        price: '',
        cost_price: '',
        min_stock_level: '0'
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error creating variant:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this variant?')) {
      try {
        await variantAPI.delete(id);
        fetchData();
      } catch (error) {
        console.error('Error deleting variant:', error);
      }
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#333' }}>Product Variants</h1>
        <button
          onClick={() => setShowForm(true)}
          style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add Variant
        </button>
      </div>

      {showForm && (
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>Add New Variant</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <select
                value={formData.product_id}
                onChange={(e) => setFormData({ ...formData, product_id: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="">Select Product</option>
                {products.map(product => (
                  <option key={product.product_id} value={product.product_id}>
                    {product.product_name}
                  </option>
                ))}
              </select>
              <select
                value={formData.variant_name}
                onChange={(e) => setFormData({ ...formData, variant_name: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              >
                <option value="Size">Size</option>
                <option value="Color">Color</option>
                <option value="Weight">Weight</option>
                <option value="Material">Material</option>
                <option value="Type">Type</option>
              </select>
              <input
                type="text"
                placeholder="Variant Value (e.g., Small, Large)"
                value={formData.variant_value}
                onChange={(e) => setFormData({ ...formData, variant_value: e.target.value })}
                required
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="SKU"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Sale Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Cost Price"
                value={formData.cost_price}
                onChange={(e) => setFormData({ ...formData, cost_price: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="number"
                placeholder="Min Stock Level"
                value={formData.min_stock_level}
                onChange={(e) => setFormData({ ...formData, min_stock_level: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Add Variant
              </button>
              <button type="button" onClick={() => setShowForm(false)} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Product</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Variant</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Value</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>SKU</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Price</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Stock</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {variants.map((variant) => (
                <tr key={variant.variant_id}>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{variant.product_name}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{variant.variant_name}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{variant.variant_value}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{variant.sku}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>₹{variant.price}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                    <span style={{ 
                      color: variant.current_stock <= variant.min_stock_level ? '#dc3545' : '#28a745',
                      fontWeight: 'bold'
                    }}>
                      {variant.current_stock}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                    <button
                      onClick={() => handleDelete(variant.variant_id)}
                      style={{ padding: '0.25rem 0.5rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Variants;