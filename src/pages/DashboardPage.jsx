import React from 'react';
import { useNavigate } from 'react-router-dom';
function DashboardPage() {
  const stats = [
  {
    title: "Total Sales",
    value: "$12,450",
    subtitle: "↑ 12.5% from last month"
  },
  {
    title: "Total Orders",
    value: "342",
    subtitle: "This month"
  },
  {
    title: "Customers",
    value: "128",
    subtitle: "Active customers"
  },
  {
    title: "Menu Items",
    value: "45",
    subtitle: "Available items"
  }
];
const handleCardClick = (title) => {
  if (title === "Total Sales") navigate("/admin/sales");
  if (title === "Total Orders") navigate("/admin/orders");
  if (title === "Customers") navigate("/admin/customers");
  if (title === "Menu Items") navigate("/admin/menu");
};
const navigate = useNavigate();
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
      {stats.map((item, index) => (
  <div key={index} 
  onClick={() => handleCardClick(item.title)} 
  style={{
  padding: '20px',
  background: 'white',
  borderRadius: '10px',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  cursor: 'pointer',
  transition: '0.2s'
}}
onMouseOver={(e) => {
  e.currentTarget.style.transform = 'scale(1.03)';
}}
onMouseOut={(e) => {
  e.currentTarget.style.transform = 'scale(1)';
}}>
    <h3 style={{ color: '#666', marginBottom: '10px' }}>
      {item.title}
    </h3>

    <p style={{
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#667eea'
    }}>
      {item.value}
    </p>

    <p style={{
      color: '#666',
      fontSize: '14px'
    }}>
      {item.subtitle}
    </p>
  </div>
))}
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