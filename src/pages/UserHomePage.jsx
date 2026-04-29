import React from 'react';
import { useNavigate } from 'react-router-dom';

function UserHomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '80px 20px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Welcome to LOKOMAX!</h1>
        <p style={{ fontSize: '18px', marginBottom: '30px' }}>Discover our delicious menu</p>
        <button 
          onClick={() => navigate('/user/menu')}
          style={{
            background: 'white',
            color: '#667eea',
            border: 'none',
            padding: '12px 32px',
            fontSize: '16px',
            borderRadius: '25px',
            cursor: 'pointer'
          }}
        >
          Browse Menu
        </button>
      </div>
    </div>
  );
}

export default UserHomePage;