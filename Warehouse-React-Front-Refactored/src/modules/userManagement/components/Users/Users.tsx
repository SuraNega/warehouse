import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { useUsers } from '../../../../hooks/useUserApi'
import type { User } from '../../../../types/auth/user'
import { useNavigate } from 'react-router-dom'
import { Dialog } from 'primereact/dialog'
import { UserForm } from './UserForm'

const APPLICATION_PREFIX = 'CATS-WH'

export const Users = () => {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | undefined>()
  const [activeTab, setActiveTab] = useState('users')

  const { data: users = [], isLoading, error } = useUsers(APPLICATION_PREFIX)

  const tabs = [
    { key: 'users', label: 'Users Management', path: '/main/users' },
    { key: 'assignment', label: 'Store Assignment', path: '/main/users/store-assignment' }
  ]

  const handleTabClick = (tab: typeof tabs[0]) => {
    setActiveTab(tab.key)
    navigate(tab.path)
  }

  const handleCreate = () => {
    setSelectedUser(undefined)
    setShowForm(true)
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setShowForm(true)
  }

  const handleRoles = (user: User) => {
    navigate(`${user.id}/roles`)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedUser(undefined)
  }

  const actionBodyTemplate = (rowData: User) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-warning p-button-text"
          onClick={() => handleEdit(rowData)}
          tooltip="Edit"
          tooltipOptions={{ position: 'top' }}
        />
        <Button
          icon="pi pi-users"
          className="p-button-rounded p-button-success p-button-text"
          onClick={() => handleRoles(rowData)}
          tooltip="Manage Roles"
          tooltipOptions={{ position: 'top' }}
        />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <i className="pi pi-exclamation-triangle text-red-400"></i>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Error loading users
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading users.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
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
        {activeTab === 'users' && (
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold text-gray-900">Users</h1>
              <Button
                label="New User"
                icon="pi pi-plus"
                onClick={handleCreate}
                className="p-button-primary"
              />
            </div>

            <div className="bg-white rounded-lg shadow">
              <DataTable
                value={users}
                loading={isLoading}
                paginator
                rows={10}
                rowsPerPageOptions={[5, 10, 25, 50]}
                className="p-datatable-sm"
                emptyMessage="No users found."
                stripedRows
                showGridlines={false}
              >
                <Column
                  field="first_name"
                  header="First Name"
                  sortable
                  style={{ minWidth: '150px' }}
                />
                <Column
                  field="last_name"
                  header="Last Name"
                  sortable
                  style={{ minWidth: '150px' }}
                />
                <Column
                  field="email"
                  header="Email"
                  sortable
                  style={{ minWidth: '200px' }}
                />
                <Column
                  field="phone_number"
                  header="Phone Number"
                  sortable
                  style={{ minWidth: '150px' }}
                />
                <Column
                  header="Actions"
                  body={actionBodyTemplate}
                  style={{ minWidth: '120px', textAlign: 'center' }}
                  exportable={false}
                />
              </DataTable>
            </div>

            <Dialog
              header={selectedUser ? 'Edit User' : 'Add New User'}
              visible={showForm}
              onHide={handleFormClose}
              style={{ width: '600px' }}
              modal
              closable
            >
              <UserForm
                user={selectedUser}
                applicationPrefix={APPLICATION_PREFIX}
                onClose={handleFormClose}
              />
            </Dialog>
          </div>
        )}
      </div>
    </div>
  )
}