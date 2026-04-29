import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const location = useLocation()
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }
  
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>☕ Cafe Management System</h1>
      </div>
      
      <div className="navbar-menu">
        <Link to="/dashboard" className={isActive('/dashboard')}>
          📊 Dashboard
        </Link>
        <Link to="/menu" className={isActive('/menu')}>
          📋 Menu
        </Link>
        <Link to="/orders" className={isActive('/orders')}>
          🛒 Orders
        </Link>
        <Link to="/messages" className={isActive('/messages')}>
          💬 Messages
        </Link>
        <Link to="/staff" className={isActive('/staff')}>
          👥 Staff
        </Link>
        <Link to="/inventory" className={isActive('/inventory')}>
          📦 Inventory
        </Link>
        <Link to="/reports" className={isActive('/reports')}>
          📈 Reports
        </Link>
        <Link to="/customers" className={isActive('/customers')}>
          👤 Customers
        </Link>
        <Link to="/settings" className={isActive('/settings')}>
          ⚙️ Settings
        </Link>
      </div>
      
      <div className="navbar-user">
        <span>Admin</span>
        <Link to="/login" className="logout-btn">Logout</Link>
      </div>
    </nav>
  )
}

export default Navbar