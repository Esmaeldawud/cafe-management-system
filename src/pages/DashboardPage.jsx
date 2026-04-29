import React from 'react';

function DashboardPage() {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Dashboard</h1>
      <p style={{ marginBottom: '30px', color: '#666' }}>Welcome back! Here's what's happening today.</p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ padding: '20px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>Total Sales</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>$12,450</p>
          <p style={{ color: 'green', fontSize: '14px' }}>↑ 12.5% from last month</p>
        </div>
        
        <div style={{ padding: '20px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>Total Orders</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>342</p>
          <p style={{ color: '#666', fontSize: '14px' }}>This month</p>
        </div>
        
        <div style={{ padding: '20px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>Customers</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>128</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Active customers</p>
        </div>
        
        <div style={{ padding: '20px', background: 'white', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>Menu Items</h3>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>45</p>
          <p style={{ color: '#666', fontSize: '14px' }}>Available items</p>
        </div>
      </div>
      
      <div style={{ background: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginBottom: '15px' }}>Recent Orders</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
              <th style={{ textAlign: 'left', padding: '10px' }}>Order ID</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Customer</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Total</th>
              <th style={{ textAlign: 'left', padding: '10px' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '10px' }}>#ORD-001</td>
              <td style={{ padding: '10px' }}>John Doe</td>
              <td style={{ padding: '10px' }}>$45.50</td>
              <td style={{ padding: '10px' }}><span style={{ background: '#d4edda', color: '#155724', padding: '4px 8px', borderRadius: '4px' }}>Completed</span></td>
            </tr>
            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '10px' }}>#ORD-002</td>
              <td style={{ padding: '10px' }}>Jane Smith</td>
              <td style={{ padding: '10px' }}>$28.00</td>
              <td style={{ padding: '10px' }}><span style={{ background: '#fff3cd', color: '#856404', padding: '4px 8px', borderRadius: '4px' }}>Processing</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DashboardPage;