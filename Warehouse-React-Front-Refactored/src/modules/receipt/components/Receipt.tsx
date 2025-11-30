import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { useReceipts, useCreateReceipt } from '../../../hooks/useReceiptApi'
import type { Receipt } from '../../../types/receipt/receipt'
import { ReceiptForm } from './ui/ReceiptForm'

const Receipt: React.FC = () => {
  const [showForm, setShowForm] = useState(false)
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | undefined>()

  const { data: receipts = [], isLoading, error } = useReceipts()
  const createMutation = useCreateReceipt()

  const handleCreate = () => {
    setSelectedReceipt(undefined)
    setShowForm(true)
  }

  const handleEdit = (receipt: Receipt) => {
    setSelectedReceipt(receipt)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedReceipt(undefined)
  }

  const statusBodyTemplate = (rowData: Receipt) => {
    const severity = rowData.commodity_status === 'good' ? 'success' : 'warning'
    return <span className={`badge badge-${severity}`}>{rowData.commodity_status}</span>
  }

  const actionBodyTemplate = (rowData: Receipt) => {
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
          icon="pi pi-print"
          className="p-button-rounded p-button-info p-button-text"
          onClick={() => window.open(`/receipts/${rowData.id}/print`, '_blank')}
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
                Error loading receipts
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading receipts.'}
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
        <h1 className="text-2xl font-bold text-gray-900">Receipt Management</h1>
        <Button
          label="New Receipt"
          icon="pi pi-plus"
          onClick={handleCreate}
          className="p-button-primary"
        />
      </div>

      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={receipts}
          loading={isLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No receipts found."
          stripedRows
          showGridlines={false}
        >
          <Column
            field="reference_no"
            header="Reference No"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="commodity_status"
            header="Status"
            body={statusBodyTemplate}
            sortable
            style={{ minWidth: '100px' }}
          />
          <Column
            field="commodity_grade"
            header="Grade"
            sortable
            style={{ minWidth: '80px' }}
          />
          <Column
            field="quantity"
            header="Quantity"
            sortable
            style={{ minWidth: '100px' }}
            body={(rowData) => `${rowData.quantity} ${rowData.unit_abbreviation}`}
          />
          <Column
            field="remark"
            header="Remarks"
            style={{ minWidth: '200px' }}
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
        header={selectedReceipt ? 'Edit Receipt' : 'Create New Receipt'}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '600px' }}
        modal
        closable
      >
        <ReceiptForm
          receipt={selectedReceipt}
          onClose={handleFormClose}
        />
      </Dialog>
    </div>
  )
}

export default Receipt