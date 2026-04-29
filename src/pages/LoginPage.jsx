import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("customer");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Customer Login
      if (userType === "customer") {
        if (email === "customer@lomokax.com" && password === "customer123") {
          const userData = { email, role: "customer", name: "John Doe" };
          localStorage.setItem("user", JSON.stringify(userData));
          if (onLogin) onLogin(userData);
          navigate("/user");
        } else {
          alert("Invalid credentials. Use: customer@lomokax.com / customer123");
        }
      }
      // Admin Login
      else if (userType === "admin") {
        if (email === "admin@lomokax.com" && password === "admin123") {
          const userData = { email, role: "admin", name: "Admin User" };
          localStorage.setItem("user", JSON.stringify(userData));
          if (onLogin) onLogin(userData);
          navigate("/admin/dashboard");
        } else {
          alert("Invalid credentials. Use: admin@lomokax.com / admin123");
        }
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '10px', 
        width: '100%', 
        maxWidth: '450px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{ fontSize: '48px' }}>☕</span>
          <h1 style={{ marginTop: '10px', marginBottom: '5px', color: '#333' }}>Welcome Back</h1>
          <p style={{ color: '#666' }}>Login to your account</p>
        </div>

        {/* Role Toggle Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginBottom: '30px',
          background: '#f5f5f5',
          padding: '5px',
          borderRadius: '50px'
        }}>
          <button
            onClick={() => setUserType("customer")}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              background: userType === "customer" ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
              color: userType === "customer" ? 'white' : '#666',
              transition: 'all 0.3s'
            }}
          >
            🛍️ Customer
          </button>
          <button
            onClick={() => setUserType("admin")}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              background: userType === "admin" ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent',
              color: userType === "admin" ? 'white' : '#666',
              transition: 'all 0.3s'
            }}
          >
            👨‍💼 Admin
          </button>
        </div>
        
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '16px'
            }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              border: '2px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '16px'
            }}
            required
          />
          
          <button 
            type="submit" 
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Demo Credentials */}
        <div style={{ 
          marginTop: '30px', 
          paddingTop: '20px', 
          borderTop: '1px solid #e0e0e0'
        }}>
          <p style={{ fontSize: '12px', color: '#999', marginBottom: '10px', textAlign: 'center' }}>
            Demo Credentials:
          </p>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '10px',
            fontSize: '11px'
          }}>
            <div style={{ 
              background: '#f8f9fa', 
              padding: '10px', 
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <strong style={{ color: '#667eea', display: 'block', marginBottom: '5px' }}>Customer</strong>
              <span style={{ color: '#666', display: 'block' }}>customer@lomokax.com</span>
              <span style={{ color: '#666', display: 'block' }}>password: customer123</span>
            </div>
            <div style={{ 
              background: '#f8f9fa', 
              padding: '10px', 
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <strong style={{ color: '#667eea', display: 'block', marginBottom: '5px' }}>Admin</strong>
              <span style={{ color: '#666', display: 'block' }}>admin@lomokax.com</span>
              <span style={{ color: '#666', display: 'block' }}>password: admin123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;