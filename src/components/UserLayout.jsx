import React from 'react';
import { Outlet, Link } from 'react-router-dom';

function UserLayout({ onLogout }) {
  return (
    <div>
      <header style={{
        background: 'white',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        padding: '1rem 2rem',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/user" style={{ textDecoration: 'none', fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
            ☕ LOKOMAX
          </Link>
          
          <nav style={{ display: 'flex', gap: '20px' }}>
            <Link to="/user" style={{ textDecoration: 'none', color: '#333' }}>Home</Link>
            <Link to="/user/menu" style={{ textDecoration: 'none', color: '#333' }}>Menu</Link>
            <Link to="/user/orders" style={{ textDecoration: 'none', color: '#333' }}>My Orders</Link>
            <Link to="/user/profile" style={{ textDecoration: 'none', color: '#333' }}>Profile</Link>
          </nav>
          
          <button 
            onClick={onLogout}
            style={{
              background: '#ff4757',
              color: 'white',
              border: 'none',
              padding: '8px 20px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </header>

      <main style={{ minHeight: 'calc(100vh - 64px)', background: '#f8f9fa' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;