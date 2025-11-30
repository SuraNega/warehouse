import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Button } from 'primereact/button'
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog'
import { useRoundPlans, useCompleteRoundPlan } from '../../../../hooks/useDispatchApi'
import type { RoundPlan } from '../../../../types/dispatch/roundPlan'

export const RoundPlanCompletion = () => {
  const [selectedPlan, setSelectedPlan] = useState<RoundPlan | null>(null)

  const { data: roundPlans = [], isLoading, error } = useRoundPlans('In Progress')
  const completeMutation = useCompleteRoundPlan()

  const handleComplete = (plan: RoundPlan) => {
    setSelectedPlan(plan)
    confirmDialog({
      message: 'Are you sure you want to complete this round plan?',
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        completeMutation.mutate({
          id: plan.id,
          payload: { ...plan, status: 'Completed' }
        })
      },
      reject: () => {
        setSelectedPlan(null)
      }
    })
  }

  const actionBodyTemplate = (rowData: RoundPlan) => {
    return (
      <Button
        icon="pi pi-check"
        className="p-button-rounded p-button-warning p-button-text"
        onClick={() => handleComplete(rowData)}
        tooltip="Complete"
        tooltipOptions={{ position: 'top' }}
        loading={completeMutation.isPending && selectedPlan?.id === rowData.id}
      />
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
                Error loading round plans
              </h3>
              <div className="mt-2 text-sm text-red-700">
                {error.message || 'An error occurred while loading round plans.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4">
      <div className="bg-white rounded-lg shadow">
        <DataTable
          value={roundPlans}
          loading={isLoading}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          className="p-datatable-sm"
          emptyMessage="No round plans found."
          stripedRows
          showGridlines={false}
          scrollable
          scrollHeight="71vh"
        >
          <Column
            field="reference_no"
            header="Reference"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="program_code"
            header="Program"
            sortable
            style={{ minWidth: '120px' }}
          />
          <Column
            field="region_name"
            header="Region"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="rounds"
            header="Rounds"
            sortable
            style={{ minWidth: '100px' }}
          />
          <Column
            field="plan_reference_no"
            header="Plan"
            sortable
            style={{ minWidth: '150px' }}
          />
          <Column
            field="status"
            header="Status"
            sortable
            style={{ minWidth: '120px' }}
          />
          <Column
            header="Actions"
            body={actionBodyTemplate}
            style={{ minWidth: '100px', textAlign: 'center' }}
            exportable={false}
          />
        </DataTable>
      </div>

      <ConfirmDialog />
    </div>
  )
}