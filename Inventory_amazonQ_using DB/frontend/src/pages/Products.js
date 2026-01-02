import React, { useState, useEffect } from 'react';
import { productAPI, variantAPI } from '../services/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [variants, setVariants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showVariantForm, setShowVariantForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    product_name: '',
    sku: '',
    description: '',
    price: '',
    category: '',
    unit: '',
    min_stock_level: ''
  });
  const [productVariants, setProductVariants] = useState([]);
  const [newVariant, setNewVariant] = useState({
    variant_name: 'Size',
    variant_value: '',
    sku: '',
    price: '',
    cost_price: '',
    min_stock_level: '0'
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const [productsRes, variantsRes] = await Promise.all([
        productAPI.getAll(),
        variantAPI.getAll()
      ]);
      setProducts(productsRes.data);
      setVariants(variantsRes.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let productId;
      if (editingProduct) {
        await productAPI.update(editingProduct.product_id, formData);
        productId = editingProduct.product_id;
      } else {
        const result = await productAPI.create(formData);
        productId = result.data.productId;
      }
      
      // Save variants
      for (const variant of productVariants) {
        if (variant.isNew) {
          await variantAPI.create({ ...variant, product_id: productId });
        }
      }
      
      fetchProducts();
      resetForm();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const addVariant = () => {
    if (newVariant.variant_value.trim()) {
      setProductVariants([...productVariants, { ...newVariant, isNew: true, id: Date.now() }]);
      setNewVariant({
        variant_name: 'Size',
        variant_value: '',
        sku: '',
        price: '',
        cost_price: '',
        min_stock_level: '0'
      });
    }
  };

  const removeVariant = (index) => {
    const updatedVariants = productVariants.filter((_, i) => i !== index);
    setProductVariants(updatedVariants);
  };

  const handleEdit = async (product) => {
    setEditingProduct(product);
    setFormData({
      product_name: product.product_name,
      sku: product.sku,
      description: product.description,
      price: product.price,
      category: product.category,
      unit: product.unit,
      min_stock_level: product.min_stock_level
    });
    
    // Load existing variants
    try {
      const variantRes = await variantAPI.getByProduct(product.product_id);
      setProductVariants(variantRes.data);
    } catch (error) {
      console.error('Error loading variants:', error);
    }
    
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      product_name: '',
      sku: '',
      description: '',
      price: '',
      category: '',
      unit: '',
      min_stock_level: ''
    });
    setProductVariants([]);
    setNewVariant({
      variant_name: 'Size',
      variant_value: '',
      sku: '',
      price: '',
      cost_price: '',
      min_stock_level: '0'
    });
    setEditingProduct(null);
    setShowForm(false);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#333' }}>Products</h1>
        <button
          onClick={() => setShowForm(true)}
          style={{ padding: '0.5rem 1rem', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add Product
        </button>
      </div>

      {showForm && (
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem' }}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <input
                type="text"
                placeholder="Product Name"
                value={formData.product_name}
                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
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
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Unit"
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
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
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '1rem', minHeight: '80px' }}
            />
            
            {/* Variants Section */}
            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ marginBottom: '0.5rem' }}>Product Variants</h4>
              
              {/* Add New Variant */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.5rem', marginBottom: '1rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                <select
                  value={newVariant.variant_name}
                  onChange={(e) => setNewVariant({ ...newVariant, variant_name: e.target.value })}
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
                  placeholder="Value (e.g., Small)"
                  value={newVariant.variant_value}
                  onChange={(e) => setNewVariant({ ...newVariant, variant_value: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <input
                  type="text"
                  placeholder="SKU"
                  value={newVariant.sku}
                  onChange={(e) => setNewVariant({ ...newVariant, sku: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Price"
                  value={newVariant.price}
                  onChange={(e) => setNewVariant({ ...newVariant, price: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Cost Price"
                  value={newVariant.cost_price}
                  onChange={(e) => setNewVariant({ ...newVariant, cost_price: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <input
                  type="number"
                  placeholder="Min Stock"
                  value={newVariant.min_stock_level}
                  onChange={(e) => setNewVariant({ ...newVariant, min_stock_level: e.target.value })}
                  style={{ padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px' }}
                />
                <button
                  type="button"
                  onClick={addVariant}
                  style={{ padding: '0.5rem', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Add Variant
                </button>
              </div>
              
              {/* Existing Variants */}
              {productVariants.length > 0 && (
                <div>
                  <h5 style={{ marginBottom: '0.5rem' }}>Added Variants:</h5>
                  {productVariants.map((variant, index) => (
                    <div key={variant.id || variant.variant_id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
                      <span style={{ flex: 1 }}>
                        <strong>{variant.variant_name}:</strong> {variant.variant_value} 
                        {variant.sku && `(SKU: ${variant.sku})`} 
                        {variant.price && `- ₹${variant.price}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeVariant(index)}
                        style={{ padding: '0.25rem 0.5rem', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                {editingProduct ? 'Update' : 'Add'} Product {productVariants.length > 0 && `(${productVariants.length} variants)`}
              </button>
              <button type="button" onClick={resetForm} style={{ padding: '0.5rem 1rem', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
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
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Name</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>SKU</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Category</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Price</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Stock</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Variants</th>
                <th style={{ padding: '1rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.product_id}>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{product.product_name}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{product.sku}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>{product.category}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>₹{product.price}</td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                    <span style={{ 
                      color: product.total_stock <= product.min_stock_level ? '#dc3545' : '#28a745',
                      fontWeight: 'bold'
                    }}>
                      {product.total_stock}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                    <span style={{ fontSize: '0.9rem', color: '#666' }}>
                      {product.variant_count} variants
                    </span>
                    <button
                      onClick={() => setSelectedProduct(product)}
                      style={{ marginLeft: '0.5rem', padding: '0.25rem 0.5rem', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      View
                    </button>
                  </td>
                  <td style={{ padding: '1rem', borderBottom: '1px solid #dee2e6' }}>
                    <button
                      onClick={() => handleEdit(product)}
                      style={{ padding: '0.25rem 0.5rem', backgroundColor: '#ffc107', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '0.5rem' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.product_id)}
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

      {/* Product Variants Modal */}
      {selectedProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '8px',
            width: '800px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3>{selectedProduct.product_name} - Variants</h3>
              <button
                onClick={() => setSelectedProduct(null)}
                style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa' }}>
                    <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Variant</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Value</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>SKU</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Price</th>
                    <th style={{ padding: '0.75rem', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {variants.filter(v => v.product_id === selectedProduct.product_id).map((variant) => (
                    <tr key={variant.variant_id}>
                      <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{variant.variant_name}</td>
                      <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{variant.variant_value}</td>
                      <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>{variant.sku}</td>
                      <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>₹{variant.price}</td>
                      <td style={{ padding: '0.75rem', borderBottom: '1px solid #dee2e6' }}>
                        <span style={{
                          color: variant.current_stock <= variant.min_stock_level ? '#dc3545' : '#28a745',
                          fontWeight: 'bold'
                        }}>
                          {variant.current_stock}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;