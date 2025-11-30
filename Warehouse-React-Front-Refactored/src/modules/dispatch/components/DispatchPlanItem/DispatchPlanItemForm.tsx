import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { InputNumber } from 'primereact/inputnumber'
import { Dropdown } from 'primereact/dropdown'
import { classNames } from 'primereact/utils'
import { useLocations } from '../../../../hooks/useSetupApi'
import { useCreateDispatchPlanItem, useUpdateDispatchPlanItem } from '../../../../hooks/useDispatchApi'
import type { DispatchPlanItem } from '../../../../types/dispatch/dispatchPlanItem'

// Mock commodities data - replace with actual API
const mockCommodities = [
  { id: 1, name: 'Wheat', status: 'Approved' },
  { id: 2, name: 'Rice', status: 'Approved' },
  { id: 3, name: 'Maize', status: 'Approved' },
  { id: 4, name: 'Sorghum', status: 'Draft' },
]

const dispatchPlanItemSchema = z.object({
  commodity_id: z.number().min(1, 'Commodity is required'),
  source_id: z.number().min(1, 'Source location is required'),
  destination_id: z.number().min(1, 'Destination location is required'),
  quantity: z.number().min(0.01, 'Quantity must be greater than 0'),
})

type DispatchPlanItemFormData = z.infer<typeof dispatchPlanItemSchema>

interface DispatchPlanItemFormProps {
  item?: DispatchPlanItem
  dispatchPlanId: number
  maxQuantity: number
  onClose: () => void
}

export const DispatchPlanItemForm: React.FC<DispatchPlanItemFormProps> = ({
  item,
  dispatchPlanId,
  maxQuantity,
  onClose
}) => {
  const isEditing = !!item

  const [sourceLocationType, setSourceLocationType] = useState<string>('')
  const [destinationLocationType, setDestinationLocationType] = useState<string>('')

  const createMutation = useCreateDispatchPlanItem()
  const updateMutation = useUpdateDispatchPlanItem()

  // Fetch locations with different types
  const { data: sourceLocations = [] } = useLocations(
    sourceLocationType ? { location_type: sourceLocationType } : undefined
  )
  const { data: destinationLocations = [] } = useLocations(
    destinationLocationType ? { location_type: destinationLocationType } : undefined
  )

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<DispatchPlanItemFormData>({
    resolver: zodResolver(dispatchPlanItemSchema),
    defaultValues: {
      commodity_id: item?.commodity_id || 0,
      source_id: item?.source_id || 0,
      destination_id: item?.destination_id || 0,
      quantity: item?.quantity || 0,
    },
  })

  const selectedCommodityId = watch('commodity_id')
  const selectedSourceId = watch('source_id')
  const selectedDestinationId = watch('destination_id')
  const quantity = watch('quantity')

  const selectedCommodity = mockCommodities.find(c => c.id === selectedCommodityId)
  const selectedSource = sourceLocations.find(l => l.id === selectedSourceId)
  const selectedDestination = destinationLocations.find(l => l.id === selectedDestinationId)

  useEffect(() => {
    if (item) {
      reset({
        commodity_id: item.commodity_id,
        source_id: item.source_id,
        destination_id: item.destination_id,
        quantity: item.quantity,
      })
      setSourceLocationType(item.source_location_type || '')
      setDestinationLocationType(item.destination_location_type || '')
    }
  }, [item, reset])

  // Update location types when locations change
  useEffect(() => {
    if (selectedSource) {
      setSourceLocationType(selectedSource.location_type || '')
    }
  }, [selectedSource])

  useEffect(() => {
    if (selectedDestination) {
      setDestinationLocationType(selectedDestination.location_type || '')
    }
  }, [selectedDestination])

  const locationTypeOptions = [
    { label: 'Hub', value: 'Hub' },
    { label: 'Region', value: 'Region' },
    { label: 'Woreda', value: 'Woreda' },
    { label: 'Kebele', value: 'Kebele' },
  ]

  const filteredCommodities = mockCommodities.filter(c => c.status === 'Approved')

  const onSubmit = async (data: DispatchPlanItemFormData) => {
    try {
      const payload: Partial<DispatchPlanItem> = {
        ...data,
        dispatch_plan_id: dispatchPlanId,
        source_location_type: selectedSource?.location_type,
        destination_location_type: selectedDestination?.location_type,
        source_name: selectedSource?.name,
        destination_name: selectedDestination?.name,
        commodity_status: selectedCommodity?.status,
      }

      if (isEditing && item?.id) {
        await updateMutation.mutateAsync({ id: item.id, item: payload })
      } else {
        await createMutation.mutateAsync(payload as Omit<DispatchPlanItem, 'id'>)
      }

      onClose()
    } catch (error) {
      // Error is handled by the mutation
    }
  }

  const isQuantityValid = quantity <= maxQuantity

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="field">
        <label htmlFor="commodity_id" className="block text-sm font-medium text-gray-700 mb-1">
          Commodity *
        </label>
        <Dropdown
          id="commodity_id"
          value={selectedCommodityId}
          onChange={(e) => setValue('commodity_id', e.value)}
          options={filteredCommodities}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a commodity"
          className={classNames('w-full', { 'p-invalid': errors.commodity_id })}
        />
        {errors.commodity_id && (
          <small className="p-error">{errors.commodity_id.message}</small>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="field">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Source Location Type *
          </label>
          <Dropdown
            value={sourceLocationType}
            onChange={(e) => setSourceLocationType(e.value)}
            options={locationTypeOptions}
            placeholder="Select source type"
            className="w-full"
          />
        </div>

        <div className="field">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destination Location Type *
          </label>
          <Dropdown
            value={destinationLocationType}
            onChange={(e) => setDestinationLocationType(e.value)}
            options={locationTypeOptions}
            placeholder="Select destination type"
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="field">
          <label htmlFor="source_id" className="block text-sm font-medium text-gray-700 mb-1">
            Source Location *
          </label>
          <Dropdown
            id="source_id"
            value={selectedSourceId}
            onChange={(e) => setValue('source_id', e.value)}
            options={sourceLocations}
            optionLabel="name"
            optionValue="id"
            placeholder="Select source location"
            className={classNames('w-full', { 'p-invalid': errors.source_id })}
            disabled={!sourceLocationType}
          />
          {errors.source_id && (
            <small className="p-error">{errors.source_id.message}</small>
          )}
        </div>

        <div className="field">
          <label htmlFor="destination_id" className="block text-sm font-medium text-gray-700 mb-1">
            Destination Location *
          </label>
          <Dropdown
            id="destination_id"
            value={selectedDestinationId}
            onChange={(e) => setValue('destination_id', e.value)}
            options={destinationLocations}
            optionLabel="name"
            optionValue="id"
            placeholder="Select destination location"
            className={classNames('w-full', { 'p-invalid': errors.destination_id })}
            disabled={!destinationLocationType}
          />
          {errors.destination_id && (
            <small className="p-error">{errors.destination_id.message}</small>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
          Quantity *
        </label>
        <InputNumber
          id="quantity"
          value={quantity}
          onValueChange={(e) => setValue('quantity', e.value || 0)}
          min={0}
          max={maxQuantity}
          className={classNames('w-full', { 'p-invalid': errors.quantity || !isQuantityValid })}
          placeholder="Enter quantity"
        />
        {errors.quantity && (
          <small className="p-error">{errors.quantity.message}</small>
        )}
        {!errors.quantity && !isQuantityValid && (
          <small className="p-error">Quantity cannot exceed available limit ({maxQuantity})</small>
        )}
        <small className="text-gray-500">Maximum available: {maxQuantity}</small>
      </div>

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
          disabled={!isQuantityValid}
        />
      </div>
    </form>
  )
}