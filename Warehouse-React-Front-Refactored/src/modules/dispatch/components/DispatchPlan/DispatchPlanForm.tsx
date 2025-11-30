import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Dropdown } from 'primereact/dropdown'
import { classNames } from 'primereact/utils'
import type { DispatchPlan } from '../../../../types/dispatch/dispatchPlan'
import { useCreateDispatchPlan, useUpdateDispatchPlan } from '../../../../hooks/useDispatchApi'

// Mock monthly plans data - replace with actual API call
const mockMonthlyPlans = [
  { id: 1, reference_no: 'MP-2024-001', request_type: 'Relief', quantity: 1000 },
  { id: 2, reference_no: 'MP-2024-002', request_type: 'Development', quantity: 500 },
  { id: 3, reference_no: 'MP-2024-003', request_type: 'Emergency', quantity: 2000 },
]

const dispatchPlanSchema = z.object({
  monthly_plan_id: z.number().min(1, 'Monthly plan is required'),
  reference_no: z.string().min(1, 'Reference number is required'),
})

type DispatchPlanFormData = z.infer<typeof dispatchPlanSchema>

interface DispatchPlanFormProps {
  plan?: DispatchPlan
  onClose: () => void
}

export const DispatchPlanForm: React.FC<DispatchPlanFormProps> = ({ plan, onClose }) => {
  const isEditing = !!plan

  const createMutation = useCreateDispatchPlan()
  const updateMutation = useUpdateDispatchPlan()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<DispatchPlanFormData>({
    resolver: zodResolver(dispatchPlanSchema),
    defaultValues: {
      monthly_plan_id: plan?.request_id || 0,
      reference_no: plan?.reference_no || '',
    },
  })

  const selectedMonthlyPlanId = watch('monthly_plan_id')
  const selectedMonthlyPlan = mockMonthlyPlans.find(plan => plan.id === selectedMonthlyPlanId)

  useEffect(() => {
    if (plan) {
      reset({
        monthly_plan_id: plan.request_id || 0,
        reference_no: plan.reference_no || '',
      })
    }
  }, [plan, reset])

  // Auto-generate reference number when monthly plan is selected
  useEffect(() => {
    if (selectedMonthlyPlan && !isEditing) {
      const timestamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')
      const referenceNo = `DP-${selectedMonthlyPlan.reference_no}-${timestamp}`
      setValue('reference_no', referenceNo)
    }
  }, [selectedMonthlyPlan, setValue, isEditing])

  const onSubmit = async (data: DispatchPlanFormData) => {
    try {
      const payload: Partial<DispatchPlan> = {
        request_id: data.monthly_plan_id,
        reference_no: data.reference_no,
        status: 'Draft',
      }

      if (selectedMonthlyPlan) {
        payload.request_type = selectedMonthlyPlan.request_type
        payload.quantity = selectedMonthlyPlan.quantity
        payload.request_reference_no = selectedMonthlyPlan.reference_no
      }

      if (isEditing && plan?.id) {
        await updateMutation.mutateAsync({ id: plan.id, plan: payload })
      } else {
        await createMutation.mutateAsync(payload as Omit<DispatchPlan, 'id'>)
      }

      onClose()
    } catch (error) {
      // Error is handled by the mutation
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="field">
        <label htmlFor="monthly_plan_id" className="block text-sm font-medium text-gray-700 mb-1">
          Monthly Plan *
        </label>
        <Dropdown
          id="monthly_plan_id"
          value={selectedMonthlyPlanId}
          onChange={(e) => setValue('monthly_plan_id', e.value)}
          options={mockMonthlyPlans}
          optionLabel="reference_no"
          optionValue="id"
          placeholder="Select a monthly plan"
          className={classNames('w-full', { 'p-invalid': errors.monthly_plan_id })}
          disabled={isEditing}
        />
        {errors.monthly_plan_id && (
          <small className="p-error">{errors.monthly_plan_id.message}</small>
        )}
      </div>

      {selectedMonthlyPlan && (
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Plan Details</h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Request Type:</span> {selectedMonthlyPlan.request_type}
            </div>
            <div>
              <span className="font-medium">Quantity:</span> {selectedMonthlyPlan.quantity?.toLocaleString()}
            </div>
          </div>
        </div>
      )}

      <div className="field">
        <label htmlFor="reference_no" className="block text-sm font-medium text-gray-700 mb-1">
          Reference Number *
        </label>
        <InputText
          id="reference_no"
          {...register('reference_no')}
          className={classNames('w-full', { 'p-invalid': errors.reference_no })}
          placeholder="Enter reference number"
          readOnly={!isEditing} // Auto-generated for new plans
        />
        {errors.reference_no && (
          <small className="p-error">{errors.reference_no.message}</small>
        )}
      </div>

      {isEditing && plan && (
        <div className="field">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <InputText
            value={plan.status || ''}
            readOnly
            className="w-full bg-gray-100"
          />
        </div>
      )}

      <div className="flex justify-end gap-2 pt-4">
        <Button
          type="button"
          label="Cancel"
          icon="pi pi-times"
          className="p-button-text p-button-secondary"
          onClick={onClose}
        />
        <Button
          type="submit"
          label={isEditing ? 'Update' : 'Create'}
          icon="pi pi-check"
          loading={isSubmitting || createMutation.isPending || updateMutation.isPending}
          className="p-button-primary"
        />
      </div>
    </form>
  )
}