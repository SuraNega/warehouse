import React, { useState } from 'react'
import { Button } from '../shared'

interface User {
  id: number
  first_name: string
  last_name: string
  email: string
  role_id: number
}

interface Store {
  id: number
  name: string
  location: string
}

const mockUsers: User[] = [
  { id: 1, first_name: 'John', last_name: 'Storekeeper', email: 'storekeeper@cats.com', role_id: 3 },
  { id: 2, first_name: 'Jane', last_name: 'Operator', email: 'operator@cats.com', role_id: 4 },
  { id: 3, first_name: 'Bob', last_name: 'Manager', email: 'manager@cats.com', role_id: 2 }
]

const mockStores: Store[] = [
  { id: 1, name: 'Main Warehouse', location: 'Nairobi' },
  { id: 2, name: 'Branch Warehouse A', location: 'Mombasa' },
  { id: 3, name: 'Branch Warehouse B', location: 'Kisumu' },
  { id: 4, name: 'Distribution Center', location: 'Nakuru' }
]

export const StoreAssignmentForm: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [assignedStores, setAssignedStores] = useState<number[]>([])

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const userId = parseInt(e.target.value)
    const user = mockUsers.find(u => u.id === userId)
    setSelectedUser(user || null)
    // Reset assigned stores when user changes
    setAssignedStores([])
  }

  const handleStoreToggle = (storeId: number) => {
    setAssignedStores(prev =>
      prev.includes(storeId)
        ? prev.filter(id => id !== storeId)
        : [...prev, storeId]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Store Assignment:', {
      user: selectedUser,
      assignedStores
    })
    alert(`Stores assigned successfully to ${selectedUser?.first_name} ${selectedUser?.last_name}!`)
  }

  return (
    <div className="store-assignment-form">
      <h3>Store Assignment</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="user">Select User:</label>
          <select
            id="user"
            value={selectedUser?.id || ''}
            onChange={handleUserChange}
            required
          >
            <option value="">Select User</option>
            {mockUsers.map(user => (
              <option key={user.id} value={user.id}>
                {user.first_name} {user.last_name} ({user.email})
              </option>
            ))}
          </select>
        </div>

        {selectedUser && (
          <div className="form-group">
            <label>Assign Stores:</label>
            <div className="stores-list">
              {mockStores.map(store => (
                <label key={store.id} className="store-checkbox">
                  <input
                    type="checkbox"
                    checked={assignedStores.includes(store.id)}
                    onChange={() => handleStoreToggle(store.id)}
                  />
                  <span className="store-info">
                    <strong>{store.name}</strong> - {store.location}
                  </span>
                </label>
              ))}
            </div>
            {assignedStores.length > 0 && (
              <small className="assignment-summary">
                {assignedStores.length} store(s) selected
              </small>
            )}
          </div>
        )}

        <Button type="submit" disabled={!selectedUser || assignedStores.length === 0}>
          Assign Stores
        </Button>
      </form>
    </div>
  )
}