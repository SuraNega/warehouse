import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { useReceiptAuthorizations } from '../../../hooks/useReceiptApi'
import type { ReceiptAuthorization } from '../../../types/receipt/receiptAuthorization'
import { ReceiptAuthorizationForm } from './ui/ReceiptAuthorizationForm'

const ReceiptAuthorization: React.FC = () => {
  const [showForm, setShowForm] = useState(false)
  const [selectedAuth, setSelectedAuth] = useState<ReceiptAuthorization | undefined>()

  const { data: authorizations = [], isLoading, error } = useReceiptAuthorizations()

  const handleCreate = () => {
    setSelectedAuth(undefined)
    setShowForm(true)
  }

  const handleEdit = (auth: ReceiptAuthorization) => {
    setSelectedAuth(auth)
    setShowForm(true)
  }

  const handleAuthorize = (auth: ReceiptAuthorization) => {
    confirmDialog({
      message: `Are you sure you want to authorize this receipt for ${auth.store_name}?`,
      header: 'Confirm Receipt Authorization',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // TODO: Implement authorization logic
        console.log('Authorize receipt:', auth.id)
      },
    })
  }

  const handleReject = (auth: ReceiptAuthorization) => {
    confirmDialog({
      message: `Are you sure you want to reject this receipt for ${auth.store_name}?`,
      header: 'Confirm Rejection',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // TODO: Implement rejection logic
        console.log('Reject receipt:', auth.id)
      },
    })
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedAuth(undefined)
  }

  const statusBodyTemplate = (rowData: ReceiptAuthorization) => {
    const severity = rowData.status === 'authorized' ? 'success' :
                    rowData.status === 'rejected' ? 'danger' :
                    rowData.status === 'pending' ? 'warning' : 'info'
    return <span className={`badge badge-${severity}`}>{rowData.status}</span>
  }

  const actionBodyTemplate = (rowData: ReceiptAuthorization) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-warning p-button-text"
          onClick={() => handleEdit(rowData)}
          disabled={rowData.status !== 'pending'}
          tooltip="Edit"
          tooltipOptions={{ position: 'top' }}
        />
        {rowData.status === 'pending' && (
          <>
            <Button
              icon="pi pi-check"
              className="p-button-rounded p-button-success p-button-text"
              onClick={() => handleAuthorize(rowData)}
              tooltip="Authorize"
              tooltipOptions={{ position: 'top' }}
            />
            <Button
              icon="pi pi-times"
              className="p-button-rounded p-button-danger p-button-text"
              onClick={() => handleReject(rowData)}
              tooltip="Reject"
              tooltipOptions={{ position: 'top' }}
            />
          </>
        )}
        <Button
          icon="pi pi-print"
          className="p-button-rounded p-button-info p-button-text"
          onClick={() => window.open(`/receipts/${rowData.id}/print-grn`, '_blank')}
          tooltip="Print GRN"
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
                Error loading receipt authorizations
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading receipt authorizations.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Receipt Authorization</h1>
        <Button
          label="New Authorization"
          icon="pi pi-plus"
          onClick={handleCreate}
          className="p-button-primary"
        />
      </div>

      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={authorizations}
          loading={isLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No receipt authorizations found."
          stripedRows
          showGridlines={false}
        >
          <Column
            field="dispatch_reference_no"
            header="Dispatch Reference"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="store_name"
            header="Store"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="quantity"
            header="Expected Quantity"
            sortable
            style={{ minWidth: '120px' }}
            body={(rowData) => `${rowData.quantity} ${rowData.unit_abbreviation}`}
          />
          <Column
            field="received_quantity"
            header="Received Quantity"
            sortable
            style={{ minWidth: '120px' }}
            body={(rowData) => rowData.received_quantity ? `${rowData.received_quantity} ${rowData.unit_abbreviation}` : '-'}
          />
          <Column
            field="driver_name"
            header="Driver"
            style={{ minWidth: '120px' }}
          />
          <Column
            field="plate_no"
            header="Plate No"
            style={{ minWidth: '100px' }}
          />
          <Column
            field="authorizer_full_name"
            header="Authorized By"
            style={{ minWidth: '120px' }}
          />
          <Column
            field="status"
            header="Status"
            body={statusBodyTemplate}
            sortable
            style={{ minWidth: '100px' }}
          />
          <Column
            header="Actions"
            body={actionBodyTemplate}
            style={{ minWidth: '180px', textAlign: 'center' }}
            exportable={false}
          />
        </DataTable>
      </div>

      <ConfirmDialog />

      <Dialog
        header={selectedAuth ? 'Edit Receipt Authorization' : 'Create New Receipt Authorization'}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '700px' }}
        modal
        closable
      >
        <ReceiptAuthorizationForm
          authorization={selectedAuth}
          onClose={handleFormClose}
        />
      </Dialog>
    </div>
  )
}

export default ReceiptAuthorization