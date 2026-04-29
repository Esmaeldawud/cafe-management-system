import React from 'react';
import { Outlet, Link } from 'react-router-dom';

function Layout({ onLogout }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <div style={{ 
        width: '250px', 
        background: '#1a1a2e', 
        color: 'white', 
        padding: '20px',
        position: 'fixed',
        height: '100vh'
      }}>
        <div style={{ marginBottom: '30px' }}>
          <h2>☕ LOKOMAX</h2>
          <p style={{ fontSize: '12px', opacity: 0.7 }}>Admin Panel</p>
        </div>
        
        <nav>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li><Link to="/admin/dashboard" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>📊 Dashboard</Link></li>
            <li><Link to="/admin/menu" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>🍽️ Menu</Link></li>
            <li><Link to="/admin/messages" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>💬 Messages</Link></li>
            <li><Link to="/admin/orders" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>📋 Orders</Link></li>
            <li><Link to="/admin/settings" style={{ color: 'white', textDecoration: 'none', display: 'block', padding: '10px' }}>⚙️ Settings</Link></li>
          </ul>
        </nav>
        
        <button 
          onClick={onLogout}
          style={{
            marginTop: '50px',
            padding: '10px',
            width: '100%',
            background: '#ff4757',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          🚪 Logout
        </button>
      </div>

      <div style={{ flex: 1, marginLeft: '250px', padding: '20px', background: '#f5f6fa' }}>
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;