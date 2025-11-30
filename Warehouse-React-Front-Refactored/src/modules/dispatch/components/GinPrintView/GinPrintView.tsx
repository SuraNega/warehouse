import { useState } from 'react'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { useDispatches, useDispatchAuthorizations, useDownloadGIN } from '../../../../hooks/useDispatchApi'
import { GinFormDialog } from './GinFormDialog'
import type { Dispatch } from '../../../../types/dispatch/dispatch'
import type { DispatchAuthorization } from '../../../../types/dispatch/dispatchAuthorization'
import type { GinFormData } from '../../../../types/dispatch/ginForm'

const GinPrintView: React.FC = () => {
  const [selectedDispatch, setSelectedDispatch] = useState<Dispatch | null>(null)
  const [selectedDispatchAuthorization, setSelectedDispatchAuthorization] = useState<DispatchAuthorization | null>(null)
  const [showGinForm, setShowGinForm] = useState(false)

  // Fetch dispatches with status filter
  const { data: dispatches = [], isLoading: dispatchesLoading } = useDispatches({
    dispatch_status_in: ['Started', 'Approved']
  })

  // Fetch dispatch authorizations when dispatch is selected
  const { data: dispatchAuthorizations = [], isLoading: authorizationsLoading } = useDispatchAuthorizations(
    selectedDispatch?.id || 0
  )

  const downloadGINMutation = useDownloadGIN()

  const handleDispatchChange = (dispatch: Dispatch) => {
    setSelectedDispatch(dispatch)
    setSelectedDispatchAuthorization(null) // Reset authorization when dispatch changes
  }

  const handleAuthorizationChange = (authorization: DispatchAuthorization) => {
    setSelectedDispatchAuthorization(authorization)
  }

  const handlePrintClick = () => {
    setShowGinForm(true)
  }

  const handleGinFormSubmit = async (formData: GinFormData) => {
    if (!selectedDispatchAuthorization) return

    const payload = {
      ...formData,
      id: selectedDispatchAuthorization.id
    }

    try {
      await downloadGINMutation.mutateAsync(payload)
      setShowGinForm(false)
    } catch (error) {
      // Error is handled by the mutation
    }
  }

  const handleGinFormHide = () => {
    setShowGinForm(false)
  }

  return (
    <div className="p-4">
      <div className="flex flex-wrap gap-4 items-end mb-4 p-4 border border-brown-500 w-11/12">
        <div className="field">
          <label htmlFor="dispatch-select" className="block text-sm font-medium text-gray-700 mb-2">
            Select Dispatch
          </label>
          <Dropdown
            id="dispatch-select"
            value={selectedDispatch}
            options={dispatches}
            onChange={(e) => handleDispatchChange(e.value)}
            optionLabel="reference_no"
            filter
            filterBy="reference_no"
            placeholder="Select Dispatch"
            className="w-64"
            loading={dispatchesLoading}
            showClear
          />
        </div>

        <div className="field">
          <label htmlFor="authorization-select" className="block text-sm font-medium text-gray-700 mb-2">
            Select Dispatch Authorization
          </label>
          <Dropdown
            id="authorization-select"
            value={selectedDispatchAuthorization}
            options={dispatchAuthorizations}
            onChange={(e) => handleAuthorizationChange(e.value)}
            itemTemplate={(option) => (
              <div>
                {option.dispatch_reference_no} - {option.store_name}
              </div>
            )}
            valueTemplate={(option) => (
              option ? (
                <div>
                  {option.dispatch_reference_no} - {option.store_name}
                </div>
              ) : (
                <span>Select Dispatch Authorization</span>
              )
            )}
            filter
            filterBy="store_name"
            placeholder="Select Dispatch Authorization"
            className="w-64"
            loading={authorizationsLoading}
            disabled={!selectedDispatch}
            showClear
          />
        </div>

        <Button
          label="Print"
          icon="pi pi-print"
          className="p-button-success"
          disabled={!selectedDispatchAuthorization}
          onClick={handlePrintClick}
          loading={downloadGINMutation.isPending}
        />
      </div>

      <GinFormDialog
        visible={showGinForm}
        onHide={handleGinFormHide}
        onSubmit={handleGinFormSubmit}
        loading={downloadGINMutation.isPending}
      />
    </div>
  )
}

export default GinPrintView