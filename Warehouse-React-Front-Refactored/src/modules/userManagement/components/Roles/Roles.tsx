import { useState } from 'react'
import { useRoles, useCreateRole, useUpdateRole, useDeleteRole } from '../../../../hooks/useRoles'
import { Button } from '../../../../components/shared'
import { RolesForm } from '../../../../components/UserManagement/RolesForm'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button as PrimeButton } from 'primereact/button'
import { toast } from 'react-toastify'
import type { Role } from '../../../../types/userManagement/role'

export const Roles = () => {
  const { data: roles = [], isLoading, error } = useRoles()
  const createRoleMutation = useCreateRole()
  const updateRoleMutation = useUpdateRole()
  const deleteRoleMutation = useDeleteRole()

  const [showForm, setShowForm] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | undefined>()

  const handleAddRole = () => {
    setEditingRole(undefined)
    setShowForm(true)
  }

  const handleEditRole = (role: Role) => {
    setEditingRole(role)
    setShowForm(true)
  }

  const handleDeleteRole = async (role: Role) => {
    if (window.confirm(`Are you sure you want to delete the role "${role.name}"?`)) {
      try {
        await deleteRoleMutation.mutateAsync(role.id!)
        toast.success('Role deleted successfully')
      } catch (error) {
        toast.error('Failed to delete role')
      }
    }
  }

  const handleFormSubmit = async (data: { name: string }) => {
    try {
      if (editingRole) {
        await updateRoleMutation.mutateAsync({ ...editingRole, ...data })
        toast.success('Role updated successfully')
      } else {
        await createRoleMutation.mutateAsync(data)
        toast.success('Role created successfully')
      }
      setShowForm(false)
      setEditingRole(undefined)
    } catch (error) {
      toast.error('Failed to save role')
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingRole(undefined)
  }

  const actionBodyTemplate = (role: Role) => {
    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <PrimeButton
          icon="pi pi-pencil"
          className="p-button-rounded p-button-text p-button-info"
          onClick={() => handleEditRole(role)}
          disabled={updateRoleMutation.isPending}
          tooltip="Edit Role"
          tooltipOptions={{ position: 'top' }}
        />
        <PrimeButton
          icon="pi pi-trash"
          className="p-button-rounded p-button-text p-button-danger"
          onClick={() => handleDeleteRole(role)}
          disabled={deleteRoleMutation.isPending}
          tooltip="Delete Role"
          tooltipOptions={{ position: 'top' }}
        />
      </div>
    )
  }

  if (isLoading) {
    return <div className="p-4">Loading roles...</div>
  }

  if (error) {
    return <div className="p-4 text-red-500">Error loading roles: {error.message}</div>
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Roles Management</h2>
        <Button onClick={handleAddRole} disabled={createRoleMutation.isPending}>
          Add New Role
        </Button>
      </div>

      {showForm && (
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white">
          <RolesForm
            role={editingRole}
            onSubmit={handleFormSubmit}
            onCancel={handleCancel}
            isLoading={createRoleMutation.isPending || updateRoleMutation.isPending}
          />
        </div>
      )}

      <div className="card">
        <DataTable
          value={roles}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          tableStyle={{ minWidth: '50rem' }}
          className="p-datatable-sm"
        >
          <Column field="id" header="ID" sortable style={{ width: '20%' }} />
          <Column field="name" header="Name" sortable style={{ width: '60%' }} />
          <Column
            header="Actions"
            body={actionBodyTemplate}
            style={{ width: '20%' }}
          />
        </DataTable>
      </div>
    </div>
  )
}