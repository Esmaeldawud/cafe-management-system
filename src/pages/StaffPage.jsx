import { useState } from 'react'
import './StaffPage.css'

function StaffPage() {
  const [staff, setStaff] = useState([
    { id: 1, name: 'Alice Johnson', role: 'Manager', shift: 'Morning', phone: '123-456-7890', email: 'alice@cafe.com' },
    { id: 2, name: 'Bob Smith', role: 'Barista', shift: 'Morning', phone: '123-456-7891', email: 'bob@cafe.com' },
    { id: 3, name: 'Carol Davis', role: 'Cashier', shift: 'Evening', phone: '123-456-7892', email: 'carol@cafe.com' },
  ])
  
  const [showAddForm, setShowAddForm] = useState(false)
  const [newStaff, setNewStaff] = useState({ name: '', role: '', shift: '', phone: '', email: '' })

  const handleAddStaff = () => {
    setStaff([...staff, { ...newStaff, id: Date.now() }])
    setNewStaff({ name: '', role: '', shift: '', phone: '', email: '' })
    setShowAddForm(false)
  }

  return (
    <div className="staff-page">
      <div className="page-header">
        <h1>Staff Management</h1>
        <button onClick={() => setShowAddForm(true)} className="btn-primary">+ Add Staff</button>
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Add New Staff Member</h2>
            <input
              type="text"
              placeholder="Name"
              value={newStaff.name}
              onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Role"
              value={newStaff.role}
              onChange={(e) => setNewStaff({...newStaff, role: e.target.value})}
            />
            <select
              value={newStaff.shift}
              onChange={(e) => setNewStaff({...newStaff, shift: e.target.value})}
            >
              <option value="">Select Shift</option>
              <option value="Morning">Morning (8 AM - 4 PM)</option>
              <option value="Evening">Evening (4 PM - 12 AM)</option>
            </select>
            <input
              type="tel"
              placeholder="Phone"
              value={newStaff.phone}
              onChange={(e) => setNewStaff({...newStaff, phone: e.target.value})}
            />
            <input
              type="email"
              placeholder="Email"
              value={newStaff.email}
              onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
            />
            <div className="modal-actions">
              <button onClick={handleAddStaff}>Save</button>
              <button onClick={() => setShowAddForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="staff-grid">
        {staff.map(member => (
          <div key={member.id} className="staff-card">
            <div className="staff-avatar">
              {member.name.charAt(0)}
            </div>
            <div className="staff-info">
              <h3>{member.name}</h3>
              <p className="role">{member.role}</p>
              <p className="shift">Shift: {member.shift}</p>
              <p className="phone">{member.phone}</p>
              <p className="email">{member.email}</p>
            </div>
            <div className="staff-actions">
              <button className="btn-edit">Edit</button>
              <button className="btn-delete">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StaffPage