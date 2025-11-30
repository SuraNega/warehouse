import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'
import { Breadcrumb } from 'primereact/breadcrumb'
import { Dialog } from 'primereact/dialog'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { useDispatchPlan, useDispatchPlanItems, useDeleteDispatchPlanItem } from '../../../../hooks/useDispatchApi'
import type { DispatchPlanItem } from '../../../../types/dispatch/dispatchPlanItem'
import { DispatchPlanItemForm } from './DispatchPlanItemForm'
import { AuthorizationFormDialog } from './AuthorizationFormDialog'

const DispatchPlanItemContainer = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatchPlanId = parseInt(id!)

  const [showForm, setShowForm] = useState(false)
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [selectedItem, setSelectedItem] = useState<DispatchPlanItem | undefined>()
  const [authType, setAuthType] = useState<'Issue' | 'Receipt'>('Issue')

  const { data: dispatchPlan, isLoading: planLoading } = useDispatchPlan(dispatchPlanId)
  const { data: items = [], isLoading: itemsLoading } = useDispatchPlanItems(dispatchPlanId)
  const deleteMutation = useDeleteDispatchPlanItem()

  const breadcrumbItems = [
    { label: 'Dispatch Plans', command: () => navigate('/dispatch/plans') },
    { label: dispatchPlan?.reference_no || 'Plan Items' }
  ]
  const breadcrumbHome = { icon: 'pi pi-home', command: () => navigate('/') }

  const handleCreate = () => {
    setSelectedItem(undefined)
    setShowForm(true)
  }

  const handleEdit = (item: DispatchPlanItem) => {
    setSelectedItem(item)
    setShowForm(true)
  }

  const handleDelete = (item: DispatchPlanItem) => {
    confirmDialog({
      message: `Are you sure you want to delete this dispatch plan item?`,
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        deleteMutation.mutate(item.id!)
      },
    })
  }

  const handleAuthorization = (type: 'Issue' | 'Receipt') => {
    setAuthType(type)
    setShowAuthDialog(true)
  }

  const handlePrint = () => {
    // TODO: Implement print functionality
    console.log('Print requisitions')
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedItem(undefined)
  }

  const totalQuantity = items.reduce((sum, item) => sum + (item.quantity || 0), 0)
  const remainingQuantity = (dispatchPlan?.quantity || 0) - totalQuantity

  const actionBodyTemplate = (rowData: DispatchPlanItem) => {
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
          icon="pi pi-trash"
          className="p-button-rounded p-button-danger p-button-text"
          onClick={() => handleDelete(rowData)}
          tooltip="Delete"
          tooltipOptions={{ position: 'top' }}
        />
      </div>
    )
  }

  const locationBodyTemplate = (rowData: DispatchPlanItem, field: 'source' | 'destination') => {
    const name = field === 'source' ? rowData.source_name : rowData.destination_name
    const type = field === 'source' ? rowData.source_location_type : rowData.destination_location_type
    return (
      <div>
        <div className="font-medium">{name}</div>
        <div className="text-sm text-gray-500">{type}</div>
      </div>
    )
  }

  if (planLoading) {
    return <div className="p-4">Loading dispatch plan...</div>
  }

  if (!dispatchPlan) {
    return <div className="p-4">Dispatch plan not found.</div>
  }

  return (
    <div className="p-4">
      <Breadcrumb
        model={breadcrumbItems}
        home={breadcrumbHome}
        className="mb-4"
      />

      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dispatch Plan Items
          </h1>
          <p className="text-gray-600">{dispatchPlan.reference_no}</p>
        </div>
        <div className="flex gap-2">
          <Button
            label="Issue Authorization"
            icon="pi pi-file-pdf"
            onClick={() => handleAuthorization('Issue')}
            className="p-button-secondary"
          />
          <Button
            label="Receipt Authorization"
            icon="pi pi-file-pdf"
            onClick={() => handleAuthorization('Receipt')}
            className="p-button-secondary"
          />
          <Button
            label="Print Requisitions"
            icon="pi pi-print"
            onClick={handlePrint}
            className="p-button-info"
          />
          <Button
            label="Add Item"
            icon="pi pi-plus"
            onClick={handleCreate}
            className="p-button-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-blue-50">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{dispatchPlan.quantity?.toLocaleString()}</div>
            <div className="text-sm text-blue-800">Plan Quantity</div>
          </div>
        </Card>
        <Card className="bg-green-50">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{totalQuantity.toLocaleString()}</div>
            <div className="text-sm text-green-800">Allocated Quantity</div>
          </div>
        </Card>
        <Card className={`bg-${remainingQuantity >= 0 ? 'yellow' : 'red'}-50`}>
          <div className="text-center">
            <div className={`text-2xl font-bold ${remainingQuantity >= 0 ? 'text-yellow-600' : 'text-red-600'}`}>
              {remainingQuantity.toLocaleString()}
            </div>
            <div className={`text-sm ${remainingQuantity >= 0 ? 'text-yellow-800' : 'text-red-800'}`}>
              Remaining Quantity
            </div>
          </div>
        </Card>
      </div>

      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={items}
          loading={itemsLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No dispatch plan items found."
          stripedRows
          showGridlines={false}
        >
          <Column
            field="commodity_name"
            header="Commodity"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            header="Source Location"
            body={(rowData) => locationBodyTemplate(rowData, 'source')}
            style={{ minWidth: '200px' }}
          />
          <Column
            header="Destination Location"
            body={(rowData) => locationBodyTemplate(rowData, 'destination')}
            style={{ minWidth: '200px' }}
          />
          <Column
            field="quantity"
            header="Quantity"
            sortable
            style={{ minWidth: '120px' }}
            body={(rowData) => rowData.quantity?.toLocaleString()}
          />
          <Column
            field="commodity_status"
            header="Status"
            sortable
            style={{ minWidth: '100px' }}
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
        header={selectedItem ? 'Edit Dispatch Plan Item' : 'Add New Dispatch Plan Item'}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '700px' }}
        modal
        closable
      >
        <DispatchPlanItemForm
          item={selectedItem}
          dispatchPlanId={dispatchPlanId}
          maxQuantity={remainingQuantity + (selectedItem?.quantity || 0)}
          onClose={handleFormClose}
        />
      </Dialog>

      <AuthorizationFormDialog
        visible={showAuthDialog}
        onHide={() => setShowAuthDialog(false)}
        authorizationType={authType}
        dispatchPlanId={dispatchPlanId}
      />

      <ConfirmDialog />
    </div>
  )
}

export default DispatchPlanItemContainer