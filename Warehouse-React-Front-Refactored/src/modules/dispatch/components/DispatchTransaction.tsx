import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Dialog } from 'primereact/dialog'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { useDispatches } from '../../../hooks/useDispatchApi'
import type { Dispatch } from '../../../types/dispatch/dispatch'

const DispatchTransaction: React.FC = () => {
  const [selectedDispatch, setSelectedDispatch] = useState<Dispatch | undefined>()
  const [showDetails, setShowDetails] = useState(false)

  const { data: dispatches = [], isLoading, error } = useDispatches()

  const handleViewDetails = (dispatch: Dispatch) => {
    setSelectedDispatch(dispatch)
    setShowDetails(true)
  }

  const handleProcessTransaction = (dispatch: Dispatch) => {
    confirmDialog({
      message: `Are you sure you want to process transaction for dispatch ${dispatch.reference_no}?`,
      header: 'Confirm Transaction Processing',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // TODO: Implement transaction processing logic
        console.log('Process transaction:', dispatch.id)
      },
    })
  }

  const handleCompleteTransaction = (dispatch: Dispatch) => {
    confirmDialog({
      message: `Are you sure you want to complete transaction for dispatch ${dispatch.reference_no}?`,
      header: 'Confirm Transaction Completion',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // TODO: Implement transaction completion logic
        console.log('Complete transaction:', dispatch.id)
      },
    })
  }

  const statusBodyTemplate = (rowData: Dispatch) => {
    const severity = rowData.status === 'completed' ? 'success' :
                    rowData.status === 'in_transit' ? 'warning' :
                    rowData.status === 'pending' ? 'info' : 'danger'
    return <span className={`badge badge-${severity}`}>{rowData.status}</span>
  }

  const actionBodyTemplate = (rowData: Dispatch) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-eye"
          className="p-button-rounded p-button-info p-button-text"
          onClick={() => handleViewDetails(rowData)}
          tooltip="View Details"
          tooltipOptions={{ position: 'top' }}
        />
        {rowData.status === 'pending' && (
          <Button
            icon="pi pi-play"
            className="p-button-rounded p-button-success p-button-text"
            onClick={() => handleProcessTransaction(rowData)}
            tooltip="Process Transaction"
            tooltipOptions={{ position: 'top' }}
          />
        )}
        {rowData.status === 'in_transit' && (
          <Button
            icon="pi pi-check"
            className="p-button-rounded p-button-primary p-button-text"
            onClick={() => handleCompleteTransaction(rowData)}
            tooltip="Complete Transaction"
            tooltipOptions={{ position: 'top' }}
          />
        )}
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
                Error loading dispatch transactions
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading dispatch transactions.'}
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
        <h1 className="text-2xl font-bold text-gray-900">Dispatch Transactions</h1>
      </div>

      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={dispatches}
          loading={isLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No dispatch transactions found."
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
            field="status"
            header="Status"
            body={statusBodyTemplate}
            sortable
            style={{ minWidth: '120px' }}
          />
          <Column
            field="created_at"
            header="Created Date"
            sortable
            style={{ minWidth: '150px' }}
            body={(rowData) => new Date(rowData.created_at || Date.now()).toLocaleDateString()}
          />
          <Column
            field="updated_at"
            header="Last Updated"
            sortable
            style={{ minWidth: '150px' }}
            body={(rowData) => new Date(rowData.updated_at || Date.now()).toLocaleDateString()}
          />
          <Column
            header="Actions"
            body={actionBodyTemplate}
            style={{ minWidth: '150px', textAlign: 'center' }}
            exportable={false}
          />
        </DataTable>
      </div>

      <ConfirmDialog />

      <Dialog
        header="Dispatch Transaction Details"
        visible={showDetails}
        onHide={() => setShowDetails(false)}
        style={{ width: '600px' }}
        modal
        closable
      >
        {selectedDispatch && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Reference No</label>
                <p className="mt-1 text-sm text-gray-900">{selectedDispatch.reference_no}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <p className="mt-1 text-sm text-gray-900 capitalize">{selectedDispatch.status}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Created Date</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(selectedDispatch.created_at || Date.now()).toLocaleString()}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Last Updated</label>
              <p className="mt-1 text-sm text-gray-900">
                {new Date(selectedDispatch.updated_at || Date.now()).toLocaleString()}
              </p>
            </div>

            {/* TODO: Add more transaction details as needed */}
          </div>
        )}
      </Dialog>
    </div>
  )
}

export default DispatchTransaction