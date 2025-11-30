import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'
import { Dropdown } from 'primereact/dropdown'
import { BreadCrumb } from 'primereact/breadcrumb'
import { useStores } from '../../../../hooks/useSetupApi'
import { Dialog } from 'primereact/dialog'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import {
  useDispatchPlans,
  useDispatchPlanItems,
  useDispatches,
  useDispatchAuthorizations
} from '../../../../hooks/useDispatchApi'
import { useStores } from '../../../../hooks/useSetupApi'
import type { DispatchPlan } from '../../../../types/dispatch/dispatchPlan'
import type { DispatchPlanItem } from '../../../../types/dispatch/dispatchPlanItem'
import type { Dispatch } from '../../../../types/dispatch/dispatch'
import type { DispatchAuthorization } from '../../../../types/dispatch/dispatchAuthorization'
import { DispatchAuthorizationForm } from './DispatchAuthorizationForm'
import { useAuthStore } from '../../../../store/auth/authStore'

const DispatchAuthorizationContainer = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()

  const [selectedDispatchPlan, setSelectedDispatchPlan] = useState<DispatchPlan | null>(null)
  const [selectedDispatchPlanItem, setSelectedDispatchPlanItem] = useState<DispatchPlanItem | null>(null)
  const [selectedDispatch, setSelectedDispatch] = useState<Dispatch | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [selectedAuthorization, setSelectedAuthorization] = useState<DispatchAuthorization | undefined>()

  // API calls
  const { data: dispatchPlans = [] } = useDispatchPlans({
    status_eq: 'Approved',
    upstream_eq: false,
    dispatch_plan_items_source_id_eq: user?.details?.hub
  })

  const { data: dispatchPlanItems = [] } = useDispatchPlanItems(selectedDispatchPlan?.id || 0)

  const { data: dispatches = [] } = useDispatches({
    dispatch_plan_item_id_eq: selectedDispatchPlanItem?.id,
    dispatch_status_eq: 'Draft'
  })

  const { data: authorizations = [] } = useDispatchAuthorizations(selectedDispatch?.id || 0)

  const { data: stores = [] } = useStores(user?.details?.hub || 0)


  const breadcrumbItems = [
    { label: 'Dispatch', command: () => navigate('/dispatch') },
    { label: 'Authorization' }
  ]
  const breadcrumbHome = { icon: 'pi pi-home', command: () => navigate('/') }

  const canAdd = !!selectedDispatch

  const handleDispatchPlanChange = (plan: DispatchPlan) => {
    setSelectedDispatchPlan(plan)
    setSelectedDispatchPlanItem(null)
    setSelectedDispatch(null)
  }

  const handleDispatchPlanItemChange = (item: DispatchPlanItem) => {
    setSelectedDispatchPlanItem(item)
    setSelectedDispatch(null)
  }

  const handleDispatchChange = (dispatch: Dispatch) => {
    setSelectedDispatch(dispatch)
  }

  const handleAdd = () => {
    setSelectedAuthorization(undefined)
    setShowForm(true)
  }

  const handleEdit = (authorization: DispatchAuthorization) => {
    setSelectedAuthorization(authorization)
    setShowForm(true)
  }

  const handleDelete = (authorization: DispatchAuthorization) => {
    confirmDialog({
      message: 'Are you sure you want to delete this dispatch authorization?',
      header: 'Confirm Deletion',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        // TODO: Implement delete functionality
        console.log('Delete authorization', authorization.id)
      },
    })
  }

  const handleFormClose = () => {
    setShowForm(false)
    setSelectedAuthorization(undefined)
  }

  const actionBodyTemplate = (rowData: DispatchAuthorization) => {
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

  return (
    <div className="p-4">
      <Breadcrumb
        model={breadcrumbItems}
        home={breadcrumbHome}
        className="mb-4"
      />

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Dispatch Authorization</h1>
        <Button
          label="New Authorization"
          icon="pi pi-plus"
          onClick={handleAdd}
          disabled={!canAdd}
          className="p-button-primary"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-field">
          <label htmlFor="dispatchPlan" className="block text-sm font-medium text-gray-700 mb-1">
            Dispatch Plan
          </label>
          <Dropdown
            id="dispatchPlan"
            value={selectedDispatchPlan}
            options={dispatchPlans}
            onChange={(e) => handleDispatchPlanChange(e.value)}
            optionLabel="reference_no"
            placeholder="Select Dispatch Plan"
            filter
            filterBy="reference_no"
            className="w-full"
          />
        </div>

        <div className="p-field">
          <label htmlFor="dispatchPlanItem" className="block text-sm font-medium text-gray-700 mb-1">
            Issue Authorization Number
          </label>
          <Dropdown
            id="dispatchPlanItem"
            value={selectedDispatchPlanItem}
            options={dispatchPlanItems}
            onChange={(e) => handleDispatchPlanItemChange(e.value)}
            optionLabel="reference_no"
            placeholder="Select Issue Authorization Number"
            filter
            filterBy="reference_no"
            className="w-full"
            disabled={!selectedDispatchPlan}
            itemTemplate={(option) => `${option.reference_no} (${option.source_name} - ${option.destination_name})`}
          />
        </div>

        <div className="p-field">
          <label htmlFor="dispatch" className="block text-sm font-medium text-gray-700 mb-1">
            Dispatch
          </label>
          <Dropdown
            id="dispatch"
            value={selectedDispatch}
            options={dispatches}
            onChange={(e) => handleDispatchChange(e.value)}
            optionLabel="reference_no"
            placeholder="Select Dispatch"
            filter
            filterBy="reference_no"
            className="w-full"
            disabled={!selectedDispatchPlanItem}
            itemTemplate={(option) => `${option.reference_no} - ${option.plate_no}`}
          />
        </div>
      </div>

      {selectedDispatch && (
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <div className="text-sm text-gray-600">Transporter Name</div>
              <div className="font-semibold">{selectedDispatch.transporter_name}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Driver Name</div>
              <div className="font-semibold">{selectedDispatch.driver_name}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Quantity</div>
              <div className="font-semibold">{selectedDispatch.quantity?.toLocaleString()}</div>
            </div>
          </div>
        </Card>
      )}

      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={authorizations}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No dispatch authorizations found."
          stripedRows
          showGridlines={false}
        >
          <Column
            field="store_name"
            header="Store"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="quantity"
            header="Quantity"
            sortable
            style={{ minWidth: '120px' }}
            body={(rowData) => rowData.quantity?.toLocaleString()}
          />
          <Column
            field="unit_abbreviation"
            header="Unit"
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
        header={selectedAuthorization ? 'Edit Dispatch Authorization' : 'Add New Dispatch Authorization'}
        visible={showForm}
        onHide={handleFormClose}
        style={{ width: '600px' }}
        modal
        closable
      >
        <DispatchAuthorizationForm
          authorization={selectedAuthorization}
          dispatchId={selectedDispatch?.id || 0}
          stores={stores}
          onClose={handleFormClose}
        />
      </Dialog>

      <ConfirmDialog />
    </div>
  )
}

export default DispatchAuthorizationContainer