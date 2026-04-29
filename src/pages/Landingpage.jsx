import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ color: 'white', fontSize: '48px', marginBottom: '20px' }}>
        ☕ Welcome to LOKOMAX Cafe
      </h1>
      <p style={{ color: 'white', fontSize: '18px', marginBottom: '30px', maxWidth: '600px' }}>
        Experience the finest coffee, delicious pastries, and a cozy atmosphere
      </p>
      <div>
        <button 
          onClick={() => navigate('/login')}
          style={{
            background: 'white',
            color: '#667eea',
            border: 'none',
            padding: '12px 32px',
            fontSize: '16px',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: 'bold',
            marginRight: '10px'
          }}
        >
          Login
        </button>
        <button 
          onClick={() => navigate('/user/menu')}
          style={{
            background: 'transparent',
            color: 'white',
            border: '2px solid white',
            padding: '12px 32px',
            fontSize: '16px',
            borderRadius: '25px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          View Menu
        </button>
      </div>
    </div>
  );
}

export default LandingPage;