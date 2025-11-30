import React, { useState } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { InputTextarea } from 'primereact/inputtextarea'
import { Dropdown } from 'primereact/dropdown'
import { InputNumber } from 'primereact/inputnumber'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { ReceiptAuthorization } from '../../../../types/receipt/receiptAuthorization'

const receiptAuthorizationSchema = z.object({
  dispatch_id: z.number().min(1, 'Dispatch is required'),
  dispatch_reference_no: z.string().min(1, 'Dispatch reference is required'),
  store_id: z.number().min(1, 'Store is required'),
  store_name: z.string().min(1, 'Store name is required'),
  quantity: z.number().min(0.01, 'Quantity must be greater than 0'),
  received_quantity: z.number().min(0, 'Received quantity cannot be negative'),
  remark: z.string().optional(),
  status: z.string().min(1, 'Status is required'),
  authorized_by_id: z.number().min(1, 'Authorizer is required'),
  authorizer_full_name: z.string().min(1, 'Authorizer name is required'),
  auth_details: z.string().optional(),
  plate_no: z.string().min(1, 'Plate number is required'),
  driver_name: z.string().min(1, 'Driver name is required'),
  dispatch_status: z.string().min(1, 'Dispatch status is required'),
  unit_id: z.number().min(1, 'Unit is required'),
  unit_abbreviation: z.string().min(1, 'Unit abbreviation is required'),
  driver_confirmed: z.boolean()
})

type ReceiptAuthorizationFormData = z.infer<typeof receiptAuthorizationSchema>

interface ReceiptAuthorizationFormProps {
  authorization?: ReceiptAuthorization
  onClose: () => void
}

const mockDispatches = [
  { id: 1, reference_no: 'DISP-001', status: 'in_transit' },
  { id: 2, reference_no: 'DISP-002', status: 'in_transit' },
  { id: 3, reference_no: 'DISP-003', status: 'delivered' }
]

const mockStores = [
  { id: 1, name: 'Store A' },
  { id: 2, name: 'Store B' },
  { id: 3, name: 'Store C' }
]

const mockUnits = [
  { id: 1, name: 'Kilogram', abbreviation: 'kg' },
  { id: 2, name: 'Ton', abbreviation: 'ton' }
]

const statuses = [
  { label: 'Pending', value: 'pending' },
  { label: 'Authorized', value: 'authorized' },
  { label: 'Rejected', value: 'rejected' }
]

const dispatchStatuses = [
  { label: 'In Transit', value: 'in_transit' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' }
]

export const ReceiptAuthorizationForm: React.FC<ReceiptAuthorizationFormProps> = ({ authorization, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<ReceiptAuthorizationFormData>({
    resolver: zodResolver(receiptAuthorizationSchema),
    defaultValues: authorization ? {
      dispatch_id: authorization.dispatch_id,
      dispatch_reference_no: authorization.dispatch_reference_no,
      store_id: authorization.store_id,
      store_name: authorization.store_name,
      quantity: authorization.quantity,
      received_quantity: authorization.received_quantity || 0,
      remark: authorization.remark || '',
      status: authorization.status,
      authorized_by_id: authorization.authorized_by_id,
      authorizer_full_name: authorization.authorizer_full_name,
      auth_details: authorization.auth_details || '',
      plate_no: authorization.plate_no,
      driver_name: authorization.driver_name,
      dispatch_status: authorization.dispatch_status,
      unit_id: authorization.unit_id,
      unit_abbreviation: authorization.unit_abbreviation,
      driver_confirmed: authorization.driver_confirmed
    } : {
      dispatch_id: 0,
      dispatch_reference_no: '',
      store_id: 0,
      store_name: '',
      quantity: 0,
      received_quantity: 0,
      remark: '',
      status: 'pending',
      authorized_by_id: 1, // Current user
      authorizer_full_name: 'Current User',
      auth_details: '',
      plate_no: '',
      driver_name: '',
      dispatch_status: 'in_transit',
      unit_id: 0,
      unit_abbreviation: '',
      driver_confirmed: false
    }
  })

  const selectedDispatchId = watch('dispatch_id')
  const selectedStoreId = watch('store_id')

  React.useEffect(() => {
    if (selectedDispatchId) {
      const dispatch = mockDispatches.find(d => d.id === selectedDispatchId)
      if (dispatch) {
        setValue('dispatch_reference_no', dispatch.reference_no)
        setValue('dispatch_status', dispatch.status)
      }
    }
  }, [selectedDispatchId, setValue])

  React.useEffect(() => {
    if (selectedStoreId) {
      const store = mockStores.find(s => s.id === selectedStoreId)
      if (store) {
        setValue('store_name', store.name)
      }
    }
  }, [selectedStoreId, setValue])

  const onSubmit = async (data: ReceiptAuthorizationFormData) => {
    setIsSubmitting(true)
    try {
      // TODO: Implement API call
      console.log('Receipt Authorization:', data)
      alert('Receipt authorization saved successfully!')
      onClose()
    } catch (error) {
      console.error('Failed to save receipt authorization:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const dispatchOptions = mockDispatches.map(dispatch => ({
    label: `${dispatch.reference_no} (${dispatch.status})`,
    value: dispatch.id
  }))

  const storeOptions = mockStores.map(store => ({
    label: store.name,
    value: store.id
  }))

  const unitOptions = mockUnits.map(unit => ({
    label: `${unit.name} (${unit.abbreviation})`,
    value: unit.id
  }))

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="dispatch_id" className="block text-sm font-medium text-gray-700 mb-1">
            Dispatch *
          </label>
          <Controller
            name="dispatch_id"
            control={control}
            render={({ field }) => (
              <Dropdown
                id="dispatch_id"
                {...field}
                options={dispatchOptions}
                placeholder="Select dispatch"
                className={`w-full ${errors.dispatch_id ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.dispatch_id && (
            <small className="p-error">{errors.dispatch_id.message}</small>
          )}
        </div>

        <div>
          <label htmlFor="store_id" className="block text-sm font-medium text-gray-700 mb-1">
            Store *
          </label>
          <Controller
            name="store_id"
            control={control}
            render={({ field }) => (
              <Dropdown
                id="store_id"
                {...field}
                options={storeOptions}
                placeholder="Select store"
                className={`w-full ${errors.store_id ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.store_id && (
            <small className="p-error">{errors.store_id.message}</small>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Expected Quantity *
          </label>
          <Controller
            name="quantity"
            control={control}
            render={({ field }) => (
              <InputNumber
                id="quantity"
                {...field}
                min={0}
                mode="decimal"
                minFractionDigits={2}
                maxFractionDigits={2}
                className={`w-full ${errors.quantity ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.quantity && (
            <small className="p-error">{errors.quantity.message}</small>
          )}
        </div>

        <div>
          <label htmlFor="received_quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Received Quantity *
          </label>
          <Controller
            name="received_quantity"
            control={control}
            render={({ field }) => (
              <InputNumber
                id="received_quantity"
                {...field}
                min={0}
                mode="decimal"
                minFractionDigits={2}
                maxFractionDigits={2}
                className={`w-full ${errors.received_quantity ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.received_quantity && (
            <small className="p-error">{errors.received_quantity.message}</small>
          )}
        </div>

        <div>
          <label htmlFor="unit_id" className="block text-sm font-medium text-gray-700 mb-1">
            Unit *
          </label>
          <Controller
            name="unit_id"
            control={control}
            render={({ field }) => (
              <Dropdown
                id="unit_id"
                {...field}
                options={unitOptions}
                placeholder="Select unit"
                className={`w-full ${errors.unit_id ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.unit_id && (
            <small className="p-error">{errors.unit_id.message}</small>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="plate_no" className="block text-sm font-medium text-gray-700 mb-1">
            Plate Number *
          </label>
          <Controller
            name="plate_no"
            control={control}
            render={({ field }) => (
              <InputText
                id="plate_no"
                {...field}
                placeholder="Enter plate number"
                className={`w-full ${errors.plate_no ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.plate_no && (
            <small className="p-error">{errors.plate_no.message}</small>
          )}
        </div>

        <div>
          <label htmlFor="driver_name" className="block text-sm font-medium text-gray-700 mb-1">
            Driver Name *
          </label>
          <Controller
            name="driver_name"
            control={control}
            render={({ field }) => (
              <InputText
                id="driver_name"
                {...field}
                placeholder="Enter driver name"
                className={`w-full ${errors.driver_name ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.driver_name && (
            <small className="p-error">{errors.driver_name.message}</small>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="auth_details" className="block text-sm font-medium text-gray-700 mb-1">
          Authorization Details
        </label>
        <Controller
          name="auth_details"
          control={control}
          render={({ field }) => (
            <InputTextarea
              id="auth_details"
              {...field}
              rows={3}
              placeholder="Enter authorization details"
              className="w-full"
            />
          )}
        />
      </div>

      <div>
        <label htmlFor="remark" className="block text-sm font-medium text-gray-700 mb-1">
          Remarks
        </label>
        <Controller
          name="remark"
          control={control}
          render={({ field }) => (
            <InputTextarea
              id="remark"
              {...field}
              rows={2}
              placeholder="Additional remarks"
              className="w-full"
            />
          )}
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button
          type="button"
          label="Cancel"
          icon="pi pi-times"
          className="p-button-text"
          onClick={onClose}
        />
        <Button
          type="submit"
          label={authorization ? 'Update' : 'Create'}
          icon="pi pi-check"
          loading={isSubmitting}
          className="p-button-primary"
        />
      </div>
    </form>
  )
}