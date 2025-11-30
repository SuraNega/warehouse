import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Dialog } from 'primereact/dialog'
import { Card } from 'primereact/card'
import { BlockUI } from 'primereact/blockui'
import { HubAuthorizationForm } from './components/HubAuthorizationForm'
// import ReceiptAuthorization from '../receipt/components/ReceiptAuthorization'
import type { HubAuthorization, AllocationItem, AuthorizationType } from '../../types/receipt/hubAuthorization'
import './MainModule.scss'

const MainModule: React.FC = () => {
  const navigate = useNavigate()
  const [isBlocked, setIsBlocked] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isHubOperationExpanded, setIsHubOperationExpanded] = useState(false)
  const [activeView, setActiveView] = useState<string>('') // Empty by default
  
  // Hub Authorization State
  const [authorizationTypes] = useState<AuthorizationType[]>([
    { name: 'Source', value: 'source' },
    { name: 'Destination', value: 'destination' }
  ])
  const [selectedAuthorizationType, setSelectedAuthorizationType] = useState<AuthorizationType | null>(null)
  const [allocationItems, setAllocationItems] = useState<AllocationItem[]>([])
  const [selectedAllocationItem, setSelectedAllocationItem] = useState<AllocationItem | null>(null)
  const [hubAuthorizations, setHubAuthorizations] = useState<HubAuthorization[]>([])
  const [stores, setStores] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [selectedAuth, setSelectedAuth] = useState<HubAuthorization | undefined>()
  const [canAddNew, setCanAddNew] = useState(true)

  // Load stores on mount
  useEffect(() => {
    loadHubStores()
  }, [])

  const loadHubStores = () => {
    // Mock data - In production, fetch from API
    setStores([
      { id: 1, name: 'Main Warehouse' },
      { id: 2, name: 'Regional Hub A' },
      { id: 3, name: 'Regional Hub B' }
    ])
  }

  const handleAuthorizationTypeChange = (e: any) => {
    setSelectedAuthorizationType(e.value)
    setSelectedAllocationItem(null)
    setCanAddNew(true)
    setHubAuthorizations([])
    
    setIsBlocked(true)
    // Mock allocation items loading
    setTimeout(() => {
      const mockItems: AllocationItem[] = [
        {
          id: 1,
          reference_no: 'ALLOC-2024-001',
          quantity: 150,
          unit_abbreviation: 'kg',
          commodity_status: 'Good',
          status: e.value.value === 'source' ? 'Unauthorized' : 'Destination Authorized'
        },
        {
          id: 2,
          reference_no: 'ALLOC-2024-002',
          quantity: 300,
          unit_abbreviation: 'ton',
          commodity_status: 'Excellent',
          status: 'Unauthorized'
        },
        {
          id: 3,
          reference_no: 'ALLOC-2024-003',
          quantity: 200,
          unit_abbreviation: 'kg',
          commodity_status: 'Fair',
          status: e.value.value === 'source' ? 'Destination Authorized' : 'Source Authorized'
        }
      ]
      setAllocationItems(mockItems)
      setIsBlocked(false)
    }, 500)
  }

  const handleAllocationItemChange = (e: any) => {
    setSelectedAllocationItem(e.value)
    setCanAddNew(false)
    loadHubAuthorizations(e.value.id)
  }

  const loadHubAuthorizations = (itemId: number) => {
    setIsBlocked(true)
    // Mock data - replace with API call
    setTimeout(() => {
      const mockAuth: HubAuthorization[] = [
        {
          id: 1,
          dispatch_plan_item_id: itemId,
          store_id: 1,
          store_name: 'Main Warehouse',
          quantity: 75,
          unit_abbreviation: 'kg',
          authorized_by_id: 1,
          authorization_type: selectedAuthorizationType?.name
        },
        {
          id: 2,
          dispatch_plan_item_id: itemId,
          store_id: 2,
          store_name: 'Regional Hub A',
          quantity: 75,
          unit_abbreviation: 'kg',
          authorized_by_id: 1,
          authorization_type: selectedAuthorizationType?.name
        }
      ]
      setHubAuthorizations(mockAuth)
      setIsBlocked(false)
    }, 500)
  }

  const handleAuthorize = () => {
    if (!selectedAllocationItem) return
    
    let newStatus = ''
    if (selectedAllocationItem.status === 'Unauthorized' && selectedAuthorizationType?.value === 'source') {
      newStatus = 'Source Authorized'
    } else if (selectedAllocationItem.status === 'Unauthorized' && selectedAuthorizationType?.value === 'destination') {
      newStatus = 'Destination Authorized'
    } else {
      newStatus = 'Authorized'
    }
    
    setIsBlocked(true)
    setTimeout(() => {
      console.log('Authorization updated to:', newStatus)
      alert(`Item authorized successfully with status: ${newStatus}`)
      setIsBlocked(false)
    }, 500)
  }

  const handleAddNew = () => {
    if (!selectedAllocationItem) return
    
    setSelectedAuth({
      id: null,
      dispatch_plan_item_id: selectedAllocationItem.id,
      store_id: null,
      quantity: null,
      authorized_by_id: 1,
      authorization_type: selectedAuthorizationType?.name
    })
    setShowForm(true)
  }

  const handleEdit = (auth: HubAuthorization) => {
    setSelectedAuth(auth)
    setShowForm(true)
  }

  const handleFormSubmit = (data: HubAuthorization) => {
    setIsBlocked(true)
    setTimeout(() => {
      console.log('Form submitted:', data)
      
      if (data.id) {
        // Update existing
        setHubAuthorizations(prev => 
          prev.map(item => item.id === data.id ? { ...data, store_name: stores.find(s => s.id === data.store_id)?.name } : item)
        )
        alert('Hub authorization updated successfully')
      } else {
        // Add new
        const newAuth = {
          ...data,
          id: Date.now(),
          store_name: stores.find(s => s.id === data.store_id)?.name,
          unit_abbreviation: selectedAllocationItem?.unit_abbreviation
        }
        setHubAuthorizations(prev => [...prev, newAuth as HubAuthorization])
        alert('Hub authorization added successfully')
      }
      
      setShowForm(false)
      setSelectedAuth(undefined)
      setIsBlocked(false)
    }, 500)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedAuth(undefined)
  }

  const handleLogout = () => {
    navigate('/auth')
  }

  const actionBodyTemplate = (rowData: HubAuthorization) => {
    return (
      <Button
        icon="pi pi-pencil"
        className="p-button-rounded p-button-warning p-button-text"
        onClick={() => handleEdit(rowData)}
        tooltip="Edit"
        tooltipOptions={{ position: 'top' }}
      />
    )
  }

  return (
    <div className="hub-authorization-layout">
      {/* Sidebar Navigation */}
      <div className={`hub-sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <h2>CATS Warehouse</h2>
        </div>
        
        <nav className="sidebar-nav">
          <div className="menu-section">
            <div 
              className="menu-item expandable"
              onClick={() => setIsHubOperationExpanded(!isHubOperationExpanded)}
            >
              <i className="pi pi-briefcase"></i>
              <span>Hub Operation</span>
              <i className={`pi pi-chevron-${isHubOperationExpanded ? 'down' : 'right'} expand-icon`}></i>
            </div>
            
            {isHubOperationExpanded && (
              <div className="submenu">
                <div className="menu-item sub-item" onClick={() => setActiveView('hub-authorization')}>
                  <i className="pi pi-building"></i>
                  <span>Store Assignment</span>
                </div>
                <div className="menu-item sub-item" onClick={() => setActiveView('receipt-authorization')}>
                  <i className="pi pi-check-square"></i>
                  <span>Receipt Authorization</span>
                </div>
                <div className="menu-item sub-item" onClick={() => setActiveView('dispatch')}>
                  <i className="pi pi-truck"></i>
                  <span>Dispatch</span>
                </div>
              </div>
            )}
          </div>

          <div className="menu-item" onClick={() => navigate('/main/users/change-password')}>
            <i className="pi pi-key"></i>
            <span>Manage Password</span>
          </div>
          
          <div className="menu-item" onClick={() => navigate('/main/users/change-password')}>
            <i className="pi pi-lock"></i>
            <span>Change Password</span>
          </div>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="hub-main-content">
        {/* Top Header with Icons */}
        <div className="hub-header">
          <div className="header-left">
            <Button
              icon={`pi pi-${isSidebarCollapsed ? 'angle-right' : 'angle-left'}`}
              className="p-button-text p-button-rounded"
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            />
            <h1>
              {activeView === 'hub-authorization' ? 'Hub Authorization' :
               activeView === 'receipt-authorization' ? 'Receipt Authorization' :
               activeView === 'dispatch' ? 'Dispatch' :
               'Welcome'}
            </h1>
          </div>
          
          <div className="header-right">
            <Button
              icon="pi pi-user"
              className="p-button-text p-button-rounded"
              tooltip="Profile"
              tooltipOptions={{ position: 'bottom' }}
            />
            <Button
              icon="pi pi-bell"
              className="p-button-text p-button-rounded"
              tooltip="Notifications"
              tooltipOptions={{ position: 'bottom' }}
            />
            <Button
              icon="pi pi-question-circle"
              className="p-button-text p-button-rounded"
              onClick={() => window.open('https://sites.google.com/view/cats-help-center/lo?authuser=0', '_blank')}
              tooltip="Help Center"
              tooltipOptions={{ position: 'bottom' }}
            />
            <Button
              icon="pi pi-sign-out"
              className="p-button-text p-button-rounded"
              onClick={handleLogout}
              tooltip="Logout"
              tooltipOptions={{ position: 'bottom' }}
            />
          </div>
        </div>

        {/* Content Section */}
        <BlockUI blocked={isBlocked}>
          <div className="hub-content">
            {activeView === 'hub-authorization' ? (
              <>
                {/* Controls Section */}
                <div className="controls-container">
                  <div className="control-group">
                    <Dropdown
                      value={selectedAuthorizationType}
                      options={authorizationTypes}
                      onChange={handleAuthorizationTypeChange}
                      optionLabel="name"
                      placeholder="Select Authorization Type"
                      className="control-dropdown"
                    />

                    <Dropdown
                      value={selectedAllocationItem}
                      options={allocationItems}
                      onChange={handleAllocationItemChange}
                      optionLabel="reference_no"
                      placeholder="Select Allocation Item"
                      disabled={!selectedAuthorizationType}
                      filter
                      filterBy="reference_no"
                      className="control-dropdown"
                      itemTemplate={(item) => (
                        <div>
                          <div>{item.reference_no}</div>
                        </div>
                      )}
                    />

                    <Button
                      label="Authorize"
                      icon="pi pi-check"
                      disabled={!selectedAllocationItem}
                      onClick={handleAuthorize}
                      className="p-button-success"
                    />
                  </div>
                </div>

                {/* Info Card */}
                {selectedAllocationItem && (
                  <Card className="info-card">
                    <div className="info-content">
                      <div className="info-item">
                        <span className="label">Quantity:</span>
                        <span className="value">
                          <strong>{selectedAllocationItem.quantity} {selectedAllocationItem.unit_abbreviation}</strong>
                        </span>
                      </div>
                      <div className="info-item">
                        <span className="label">Commodity Status:</span>
                        <span className="value">
                          <strong>{selectedAllocationItem.commodity_status}</strong>
                        </span>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Toolbar */}
                <div className="toolbar-section">
                  <Button
                    label="New"
                    icon="pi pi-plus-circle"
                    onClick={handleAddNew}
                    disabled={canAddNew}
                    className="p-button-success"
                  />
                </div>

                {/* Data Table */}
                <div className="table-container">
                  <DataTable
                    value={hubAuthorizations}
                    emptyMessage="No hub authorizations found."
                    stripedRows
                    responsiveLayout="scroll"
                    header={<div className="table-header">Dispatch / Receipt Authorization</div>}
                  >
                    <Column
                      field="store_name"
                      header="Store"
                      sortable
                    />
                    <Column
                      field="quantity"
                      header="Quantity"
                      sortable
                    />
                    <Column
                      field="unit_abbreviation"
                      header="Unit"
                    />
                    <Column
                      header="Actions"
                      body={actionBodyTemplate}
                      style={{ width: '100px', textAlign: 'center' }}
                    />
                  </DataTable>
                </div>
              </>
            ) : activeView === 'receipt-authorization' ? (
              <ReceiptAuthorization />
            ) : activeView === 'dispatch' ? (
              <div className="empty-state">
                <div className="empty-state-content">
                  <i className="pi pi-truck" style={{ fontSize: '4rem', color: '#cbd5e0' }}></i>
                  <h2>Dispatch Module</h2>
                  <p>Dispatch functionality coming soon...</p>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-content">
                  <i className="pi pi-inbox" style={{ fontSize: '4rem', color: '#cbd5e0' }}></i>
                  <h2>Welcome to CATS Warehouse</h2>
                  <p>Select an option from the sidebar menu to get started</p>
                </div>
              </div>
            )}
          </div>
        </BlockUI>
      </div>

      {/* Form Dialog for Hub Authorization */}
      <Dialog
        header={selectedAuth?.id ? 'Edit Hub Authorization' : 'Add Hub Authorization'}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '700px' }}
        modal
      >
        <HubAuthorizationForm
          authorization={selectedAuth}
          stores={stores}
          onSubmit={handleFormSubmit}
          onClose={handleFormClose}
        />
      </Dialog>
    </div>
  )
}

export default MainModule