import React from 'react';

function UserMenuPage() {
  const menuItems = [
    { id: 1, name: 'Caffe Latte', price: 4.50, image: '☕' },
    { id: 2, name: 'Espresso', price: 3.00, image: '☕' },
    { id: 3, name: 'Croissant', price: 3.50, image: '🥐' },
    { id: 4, name: 'Cheesecake', price: 5.50, image: '🍰' },
  ];

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px' }}>Our Menu</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {menuItems.map(item => (
          <div key={item.id} style={{ background: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
            <div style={{ fontSize: '48px' }}>{item.image}</div>
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <button style={{ background: '#667eea', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '5px', cursor: 'pointer' }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserMenuPage;