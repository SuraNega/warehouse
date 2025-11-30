import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Tag } from 'primereact/tag'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { Dialog } from 'primereact/dialog'
import { useNavigate } from 'react-router-dom'
import { useDispatchPlans, useApproveDispatchPlan } from '../../../../hooks/useDispatchApi'
import type { DispatchPlan } from '../../../../types/dispatch/dispatchPlan'
import { DispatchPlanForm } from './DispatchPlanForm'
import { GenerateDispatchPlanDialog } from './GenerateDispatchPlanDialog'

const DispatchPlanContainer = () => {
  const navigate = useNavigate()
  const [showForm, setShowForm] = useState(false)
  const [showGenerateDialog, setShowGenerateDialog] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<DispatchPlan | undefined>()

  const { data: plans = [], isLoading, error } = useDispatchPlans()
  const approveMutation = useApproveDispatchPlan()

  const handleCreate = () => {
    setSelectedPlan(undefined)
    setShowForm(true)
  }

  const handleGenerate = () => {
    setShowGenerateDialog(true)
  }

  const handleEdit = (plan: DispatchPlan) => {
    if (plan.status === 'Draft') {
      setSelectedPlan(plan)
      setShowForm(true)
    }
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedPlan(undefined)
  }

  const handleViewItems = (plan: DispatchPlan) => {
    navigate(`/dispatch/plans/${plan.id}/items`)
  }

  const handleApprove = (plan: DispatchPlan) => {
    confirmDialog({
      message: `Are you sure you want to approve dispatch plan "${plan.reference_no}"?`,
      header: 'Confirm Approval',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        approveMutation.mutate(plan.id!)
      },
    })
  }

  const handleRevertToDraft = (plan: DispatchPlan) => {
    confirmDialog({
      message: `Are you sure you want to revert dispatch plan "${plan.reference_no}" to draft status?`,
      header: 'Confirm Revert',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // TODO: Implement revert to draft
        console.log('Revert to draft:', plan.id)
      },
    })
  }

  const statusBodyTemplate = (rowData: DispatchPlan) => {
    const severity = rowData.status === 'Approved' ? 'success' : 'info'
    return <Tag value={rowData.status} severity={severity} />
  }

  const actionBodyTemplate = (rowData: DispatchPlan) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-rounded p-button-warning p-button-text"
          onClick={() => handleEdit(rowData)}
          disabled={rowData.status !== 'Draft'}
          tooltip="Edit"
          tooltipOptions={{ position: 'top' }}
        />
        <Button
          icon="pi pi-list"
          className="p-button-rounded p-button-info p-button-text"
          onClick={() => handleViewItems(rowData)}
          tooltip="View Items"
          tooltipOptions={{ position: 'top' }}
        />
        {rowData.status === 'Draft' && (
          <Button
            icon="pi pi-check"
            className="p-button-rounded p-button-success p-button-text"
            onClick={() => handleApprove(rowData)}
            tooltip="Approve"
            tooltipOptions={{ position: 'top' }}
          />
        )}
        {rowData.status === 'Approved' && (
          <Button
            icon="pi pi-refresh"
            className="p-button-rounded p-button-secondary p-button-text"
            onClick={() => handleRevertToDraft(rowData)}
            tooltip="Revert to Draft"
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
                Error loading dispatch plans
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading dispatch plans.'}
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
        <h1 className="text-2xl font-bold text-gray-900">Dispatch Plans</h1>
        <div className="flex gap-2">
          <Button
            label="Generate"
            icon="pi pi-plus"
            onClick={handleGenerate}
            className="p-button-secondary"
          />
          <Button
            label="New Plan"
            icon="pi pi-plus"
            onClick={handleCreate}
            className="p-button-primary"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={plans}
          loading={isLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No dispatch plans found."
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
            field="request_type"
            header="Request Type"
            sortable
            style={{ minWidth: '120px' }}
          />
          <Column
            field="request_reference_no"
            header="Request Reference"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="commodity_name"
            header="Commodity"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="quantity"
            header="Quantity"
            sortable
            style={{ minWidth: '100px' }}
            body={(rowData) => rowData.quantity?.toLocaleString()}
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
        header={selectedPlan ? 'Edit Dispatch Plan' : 'Create New Dispatch Plan'}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '600px' }}
        modal
        closable
      >
        <DispatchPlanForm
          plan={selectedPlan}
          onClose={handleFormClose}
        />
      </Dialog>

      <GenerateDispatchPlanDialog
        visible={showGenerateDialog}
        onHide={() => setShowGenerateDialog(false)}
      />
    </div>
  )
}

export default DispatchPlanContainer