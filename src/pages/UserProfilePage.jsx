import React from 'react';

function UserProfilePage() {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px' }}>My Profile</h1>
      <div style={{ background: 'white', padding: '30px', borderRadius: '10px' }}>
        <p><strong>Name:</strong> John Doe</p>
        <p><strong>Email:</strong> customer@lomokax.com</p>
        <p><strong>Member Since:</strong> January 2024</p>
      </div>
    </div>
  );
}

export default UserProfilePage;