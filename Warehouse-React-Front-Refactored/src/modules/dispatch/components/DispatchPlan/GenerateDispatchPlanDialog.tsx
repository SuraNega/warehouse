import { useState } from 'react'
import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import { Dropdown } from 'primereact/dropdown'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { Steps } from 'primereact/steps'
import { Card } from 'primereact/card'
import { useGenerateDispatchPlan, useBulkCreateDispatchPlans } from '../../../../hooks/useDispatchApi'
import type { DispatchPlan } from '../../../../types/dispatch/dispatchPlan'

// Mock round plans data - replace with actual API
const mockRoundPlans = [
  { id: 1, reference_no: 'RP-2024-001', beneficiary: 'Region A', commodity: 'Wheat', quantity: 500 },
  { id: 2, reference_no: 'RP-2024-002', beneficiary: 'Region B', commodity: 'Rice', quantity: 300 },
  { id: 3, reference_no: 'RP-2024-003', beneficiary: 'Region C', commodity: 'Maize', quantity: 700 },
]

interface GenerateDispatchPlanDialogProps {
  visible: boolean
  onHide: () => void
}

interface ProspectivePlan {
  reference_no: string
  round_plan_id: number
  commodity: string
  quantity: number
  beneficiary: string
}

export const GenerateDispatchPlanDialog: React.FC<GenerateDispatchPlanDialogProps> = ({
  visible,
  onHide
}) => {
  const [activeStep, setActiveStep] = useState(0)
  const [selectedRoundPlan, setSelectedRoundPlan] = useState<any>(null)
  const [prospectivePlans, setProspectivePlans] = useState<ProspectivePlan[]>([])

  const generateMutation = useGenerateDispatchPlan()
  const bulkCreateMutation = useBulkCreateDispatchPlans()

  const steps = [
    { label: 'Select Round Plan' },
    { label: 'Review Generated Plans' },
    { label: 'Confirm Creation' }
  ]

  const handleRoundPlanSelect = async () => {
    if (!selectedRoundPlan) return

    try {
      // In real implementation, this would call the generate API
      // For now, mock the generated plans
      const mockGeneratedPlans: ProspectivePlan[] = [
        {
          reference_no: `DP-${selectedRoundPlan.reference_no}-001`,
          round_plan_id: selectedRoundPlan.id,
          commodity: selectedRoundPlan.commodity,
          quantity: Math.floor(selectedRoundPlan.quantity * 0.8), // 80% allocation
          beneficiary: selectedRoundPlan.beneficiary
        },
        {
          reference_no: `DP-${selectedRoundPlan.reference_no}-002`,
          round_plan_id: selectedRoundPlan.id,
          commodity: selectedRoundPlan.commodity,
          quantity: Math.floor(selectedRoundPlan.quantity * 0.2), // 20% allocation
          beneficiary: selectedRoundPlan.beneficiary
        }
      ]

      setProspectivePlans(mockGeneratedPlans)
      setActiveStep(1)
    } catch (error) {
      console.error('Failed to generate plans:', error)
    }
  }

  const handleConfirmCreation = async () => {
    try {
      // Convert prospective plans to dispatch plan format
      const plansToCreate = prospectivePlans.map(plan => ({
        reference_no: plan.reference_no,
        request_id: plan.round_plan_id,
        request_type: 'Distribution',
        quantity: plan.quantity,
        commodity_name: plan.commodity,
        status: 'Draft'
      }))

      await bulkCreateMutation.mutateAsync(plansToCreate)
      onHide()
      resetDialog()
    } catch (error) {
      console.error('Failed to create plans:', error)
    }
  }

  const resetDialog = () => {
    setActiveStep(0)
    setSelectedRoundPlan(null)
    setProspectivePlans([])
  }

  const handleHide = () => {
    onHide()
    resetDialog()
  }

  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <div className="space-y-4">
            <div className="field">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Round Plan
              </label>
              <Dropdown
                value={selectedRoundPlan}
                onChange={(e) => setSelectedRoundPlan(e.value)}
                options={mockRoundPlans}
                optionLabel="reference_no"
                placeholder="Choose a round plan to generate dispatch plans from"
                className="w-full"
              />
            </div>

            {selectedRoundPlan && (
              <Card className="bg-blue-50">
                <div className="text-sm">
                  <h4 className="font-medium text-blue-900 mb-2">Selected Round Plan Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div><span className="font-medium">Reference:</span> {selectedRoundPlan.reference_no}</div>
                    <div><span className="font-medium">Beneficiary:</span> {selectedRoundPlan.beneficiary}</div>
                    <div><span className="font-medium">Commodity:</span> {selectedRoundPlan.commodity}</div>
                    <div><span className="font-medium">Quantity:</span> {selectedRoundPlan.quantity?.toLocaleString()}</div>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )

      case 1:
        return (
          <div className="space-y-4">
            <h4 className="text-lg font-medium">Generated Dispatch Plans</h4>
            <DataTable
              value={prospectivePlans}
              className="p-datatable-sm"
              emptyMessage="No plans generated"
            >
              <Column field="reference_no" header="Reference No" />
              <Column field="commodity" header="Commodity" />
              <Column field="quantity" header="Quantity" body={(rowData) => rowData.quantity?.toLocaleString()} />
              <Column field="beneficiary" header="Beneficiary" />
            </DataTable>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <i className="pi pi-exclamation-triangle text-yellow-400"></i>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-yellow-800">
                    Confirm Bulk Creation
                  </h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    You are about to create {prospectivePlans.length} dispatch plan(s).
                    This action cannot be undone.
                  </div>
                </div>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              <p><strong>Total Plans:</strong> {prospectivePlans.length}</p>
              <p><strong>Total Quantity:</strong> {prospectivePlans.reduce((sum, plan) => sum + plan.quantity, 0).toLocaleString()}</p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  const renderFooter = () => {
    const isLastStep = activeStep === steps.length - 1

    return (
      <div className="flex justify-between">
        <Button
          label="Back"
          icon="pi pi-arrow-left"
          className="p-button-secondary"
          onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
          disabled={activeStep === 0}
        />

        <div className="flex gap-2">
          <Button
            label="Cancel"
            icon="pi pi-times"
            className="p-button-text"
            onClick={handleHide}
          />

          {isLastStep ? (
            <Button
              label="Create Plans"
              icon="pi pi-check"
              className="p-button-primary"
              onClick={handleConfirmCreation}
              loading={bulkCreateMutation.isPending}
            />
          ) : (
            <Button
              label="Next"
              icon="pi pi-arrow-right"
              className="p-button-primary"
              onClick={activeStep === 0 ? handleRoundPlanSelect : () => setActiveStep(prev => prev + 1)}
              disabled={activeStep === 0 && !selectedRoundPlan}
              loading={generateMutation.isPending}
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <Dialog
      header="Generate Dispatch Plans"
      visible={visible}
      onHide={handleHide}
      style={{ width: '800px' }}
      modal
      closable
      footer={renderFooter}
    >
      <div className="space-y-6">
        <Steps
          model={steps}
          activeIndex={activeStep}
          className="mb-4"
        />

        <div className="min-h-[300px]">
          {renderStepContent()}
        </div>
      </div>
    </Dialog>
  )
}