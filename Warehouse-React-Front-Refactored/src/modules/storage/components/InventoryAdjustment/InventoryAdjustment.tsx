import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { InventoryAdjustmentForm } from '../../../../components/Storage/InventoryAdjustmentForm'

const InventoryAdjustment = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('adjustment')

  const tabs = [
    { key: 'detail', label: 'Stacking Details', path: '/main/stacking' },
    { key: 'transaction', label: 'Stack Transaction', path: '/main/stacking/stack-transaction' },
    { key: 'adjustment', label: 'Inventory Adjustment', path: '/main/stacking/inventory-adjustment' }
  ]

  const handleTabClick = (tab: typeof tabs[0]) => {
    setActiveTab(tab.key)
    navigate(tab.path)
  }

  return (
    <div className="stacking-page">
      <h2>Stacking Management</h2>

      {/* Navigation Tabs */}
      <div className="stacking-tabs">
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
        {activeTab === 'adjustment' && <InventoryAdjustmentForm />}
      </div>
    </div>
  )
}

export default InventoryAdjustment