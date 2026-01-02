import React, { useState, useEffect } from 'react';
import { salesAPI } from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Analytics = () => {
  const [profitData, setProfitData] = useState([]);
  const [wasteData, setWasteData] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [profitRes, wasteRes, topRes] = await Promise.all([
        salesAPI.getProfitAnalysis(),
        salesAPI.getWasteAnalysis(),
        salesAPI.getTopProducts()
      ]);
      setProfitData(profitRes.data);
      setWasteData(wasteRes.data);
      setTopProducts(topRes.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem', color: '#333' }}>Analytics & Reports</h1>

      {/* Profit/Loss Chart */}
      <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#333' }}>Profit/Loss Trend (Last 30 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={profitData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="daily_profit" stroke="#28a745" name="Profit" />
            <Line type="monotone" dataKey="revenue" stroke="#007bff" name="Revenue" />
            <Line type="monotone" dataKey="cost" stroke="#dc3545" name="Cost" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        {/* Top Products */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Top Selling Products</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={topProducts}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ product_name, total_sold }) => `${product_name}: ${total_sold}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="total_sold"
              >
                {topProducts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Waste Analysis */}
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginBottom: '1rem', color: '#333' }}>Waste Impact (Last 30 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={wasteData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="daily_loss" stroke="#dc3545" name="Daily Loss" />
              <Line type="monotone" dataKey="total_wasted" stroke="#ffc107" name="Quantity Wasted" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '2rem' }}>
        <div style={{ backgroundColor: '#e8f5e8', padding: '1.5rem', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#388e3c', marginBottom: '0.5rem' }}>Total Profit</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>
            ₹{Array.isArray(profitData) ? profitData.reduce((sum, item) => sum + parseFloat(item.daily_profit || 0), 0).toFixed(2) : '0.00'}
          </p>
        </div>
        <div style={{ backgroundColor: '#e3f2fd', padding: '1.5rem', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#1976d2', marginBottom: '0.5rem' }}>Total Revenue</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>
            ₹{Array.isArray(profitData) ? profitData.reduce((sum, item) => sum + parseFloat(item.revenue || 0), 0).toFixed(2) : '0.00'}
          </p>
        </div>
        <div style={{ backgroundColor: '#fee', padding: '1.5rem', borderRadius: '8px', textAlign: 'center' }}>
          <h3 style={{ color: '#c33', marginBottom: '0.5rem' }}>Total Waste Loss</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>
            ₹{Array.isArray(wasteData) ? wasteData.reduce((sum, item) => sum + parseFloat(item.daily_loss || 0), 0).toFixed(2) : '0.00'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;