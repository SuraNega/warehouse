import React, { useState, useEffect } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { InputTextarea } from 'primereact/inputtextarea'
import { Dropdown } from 'primereact/dropdown'
import { InputNumber } from 'primereact/inputnumber'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCreateReceipt, useReceiptAuthorizations } from '../../../../hooks/useReceiptApi'
import type { Receipt } from '../../../../types/receipt/receipt'
import type { ReceiptAuthorization } from '../../../../types/receipt/receiptAuthorization'

const receiptSchema = z.object({
  receipt_authorization_id: z.number().min(1, 'Receipt authorization is required'),
  commodity_status: z.string().min(1, 'Commodity status is required'),
  commodity_grade: z.string().optional(),
  quantity: z.number().min(0.01, 'Quantity must be greater than 0'),
  remark: z.string().optional(),
  unit_id: z.number().min(1, 'Unit is required'),
  unit_abbreviation: z.string().min(1, 'Unit abbreviation is required'),
  reference_no: z.string().min(1, 'Reference number is required')
})

type ReceiptFormData = z.infer<typeof receiptSchema>

interface ReceiptFormProps {
  receipt?: Receipt
  onClose: () => void
}

const mockUnits = [
  { id: 1, name: 'Kilogram', abbreviation: 'kg' },
  { id: 2, name: 'Ton', abbreviation: 'ton' },
  { id: 3, name: 'Liter', abbreviation: 'L' }
]

const commodityStatuses = [
  { label: 'Good', value: 'good' },
  { label: 'Damaged', value: 'damaged' },
  { label: 'Fair', value: 'fair' }
]

const commodityGrades = [
  { label: 'Grade A', value: 'A' },
  { label: 'Grade B', value: 'B' },
  { label: 'Grade C', value: 'C' }
]

export const ReceiptForm: React.FC<ReceiptFormProps> = ({ receipt, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const createMutation = useCreateReceipt()
  const { data: receiptAuthorizations = [] } = useReceiptAuthorizations()

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<ReceiptFormData>({
    resolver: zodResolver(receiptSchema),
    defaultValues: receipt ? {
      receipt_authorization_id: receipt.receipt_authorization_id,
      commodity_status: receipt.commodity_status,
      commodity_grade: receipt.commodity_grade || '',
      quantity: receipt.quantity,
      remark: receipt.remark || '',
      unit_id: receipt.unit_id,
      unit_abbreviation: receipt.unit_abbreviation,
      reference_no: receipt.reference_no
    } : {
      receipt_authorization_id: 0,
      commodity_status: '',
      commodity_grade: '',
      quantity: 0,
      remark: '',
      unit_id: 0,
      unit_abbreviation: '',
      reference_no: ''
    }
  })

  const selectedAuthId = watch('receipt_authorization_id')
  const selectedUnitId = watch('unit_id')

  useEffect(() => {
    if (selectedAuthId && receiptAuthorizations.length > 0) {
      const selectedAuth = receiptAuthorizations.find(auth => auth.id === selectedAuthId)
      if (selectedAuth) {
        setValue('quantity', selectedAuth.quantity)
        setValue('unit_id', selectedAuth.unit_id)
        setValue('unit_abbreviation', selectedAuth.unit_abbreviation)
      }
    }
  }, [selectedAuthId, receiptAuthorizations, setValue])

  useEffect(() => {
    if (selectedUnitId) {
      const unit = mockUnits.find(u => u.id === selectedUnitId)
      if (unit) {
        setValue('unit_abbreviation', unit.abbreviation)
      }
    }
  }, [selectedUnitId, setValue])

  const onSubmit = async (data: ReceiptFormData) => {
    setIsSubmitting(true)
    try {
      await createMutation.mutateAsync(data)
      onClose()
    } catch (error) {
      console.error('Failed to create receipt:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const receiptAuthOptions = receiptAuthorizations.map(auth => ({
    label: `${auth.dispatch_reference_no} - ${auth.store_name} (${auth.quantity} ${auth.unit_abbreviation})`,
    value: auth.id
  }))

  const unitOptions = mockUnits.map(unit => ({
    label: `${unit.name} (${unit.abbreviation})`,
    value: unit.id
  }))

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="receipt_authorization_id" className="block text-sm font-medium text-gray-700 mb-1">
          Receipt Authorization *
        </label>
        <Controller
          name="receipt_authorization_id"
          control={control}
          render={({ field }) => (
            <Dropdown
              id="receipt_authorization_id"
              {...field}
              options={receiptAuthOptions}
              placeholder="Select receipt authorization"
              className={`w-full ${errors.receipt_authorization_id ? 'p-invalid' : ''}`}
            />
          )}
        />
        {errors.receipt_authorization_id && (
          <small className="p-error">{errors.receipt_authorization_id.message}</small>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="commodity_status" className="block text-sm font-medium text-gray-700 mb-1">
            Commodity Status *
          </label>
          <Controller
            name="commodity_status"
            control={control}
            render={({ field }) => (
              <Dropdown
                id="commodity_status"
                {...field}
                options={commodityStatuses}
                placeholder="Select status"
                className={`w-full ${errors.commodity_status ? 'p-invalid' : ''}`}
              />
            )}
          />
          {errors.commodity_status && (
            <small className="p-error">{errors.commodity_status.message}</small>
          )}
        </div>

        <div>
          <label htmlFor="commodity_grade" className="block text-sm font-medium text-gray-700 mb-1">
            Commodity Grade
          </label>
          <Controller
            name="commodity_grade"
            control={control}
            render={({ field }) => (
              <Dropdown
                id="commodity_grade"
                {...field}
                options={commodityGrades}
                placeholder="Select grade"
                className="w-full"
              />
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Quantity *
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

      <div>
        <label htmlFor="reference_no" className="block text-sm font-medium text-gray-700 mb-1">
          Reference Number *
        </label>
        <Controller
          name="reference_no"
          control={control}
          render={({ field }) => (
            <InputText
              id="reference_no"
              {...field}
              placeholder="Enter reference number"
              className={`w-full ${errors.reference_no ? 'p-invalid' : ''}`}
            />
          )}
        />
        {errors.reference_no && (
          <small className="p-error">{errors.reference_no.message}</small>
        )}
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
              rows={3}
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
          label={receipt ? 'Update' : 'Create'}
          icon="pi pi-check"
          loading={isSubmitting}
          className="p-button-primary"
        />
      </div>
    </form>
  )
}