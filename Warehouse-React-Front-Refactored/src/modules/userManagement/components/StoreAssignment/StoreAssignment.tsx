import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { StoreAssignmentForm } from '../../../../components/UserManagement/StoreAssignmentForm'

const StoreAssignment = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('assignment')

  const tabs = [
    { key: 'users', label: 'Users Management', path: '/main/users' },
    { key: 'assignment', label: 'Store Assignment', path: '/main/users/store-assignment' }
  ]

  const handleTabClick = (tab: typeof tabs[0]) => {
    setActiveTab(tab.key)
    navigate(tab.path)
  }

  return (
    <div className="user-management-page">
      <h2>User Management</h2>

      {/* Navigation Tabs */}
      <div className="user-tabs">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={`tab-button ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => handleTabClick(tab)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="tab-content">
        {activeTab === 'assignment' && <StoreAssignmentForm />}
      </div>
    </div>
  )
}

export default StoreAssignment