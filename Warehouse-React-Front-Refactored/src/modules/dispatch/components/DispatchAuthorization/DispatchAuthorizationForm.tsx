import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from 'primereact/button'
import { InputNumber } from 'primereact/inputnumber'
import { Dropdown } from 'primereact/dropdown'
import { classNames } from 'primereact/utils'
import { useCreateDispatchAuthorization, useUpdateDispatchAuthorization } from '../../../../hooks/useDispatchApi'
import type { DispatchAuthorization } from '../../../../types/dispatch/dispatchAuthorization'
import type { Store } from '../../../../types/setup/store'

const dispatchAuthorizationSchema = z.object({
  store_id: z.number().min(1, 'Store is required'),
  quantity: z.number().min(0.01, 'Quantity must be greater than 0'),
})

type DispatchAuthorizationFormData = z.infer<typeof dispatchAuthorizationSchema>

interface DispatchAuthorizationFormProps {
  authorization?: DispatchAuthorization
  dispatchId: number
  stores: Store[]
  onClose: () => void
}

export const DispatchAuthorizationForm: React.FC<DispatchAuthorizationFormProps> = ({
  authorization,
  dispatchId,
  stores,
  onClose
}) => {
  const isEditing = !!authorization

  const createMutation = useCreateDispatchAuthorization()
  const updateMutation = useUpdateDispatchAuthorization()

  const {
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<DispatchAuthorizationFormData>({
    resolver: zodResolver(dispatchAuthorizationSchema),
    defaultValues: {
      store_id: authorization?.store_id || 0,
      quantity: authorization?.quantity || 0,
    },
  })

  const selectedStoreId = watch('store_id')
  const quantity = watch('quantity')

  useEffect(() => {
    if (authorization) {
      reset({
        store_id: authorization.store_id,
        quantity: authorization.quantity,
      })
    }
  }, [authorization, reset])

  const selectedStore = stores.find(s => s.id === selectedStoreId)

  const onSubmit = async (data: DispatchAuthorizationFormData) => {
    try {
      const payload: Omit<DispatchAuthorization, 'id'> = {
        ...data,
        dispatch_id: dispatchId,
        store_name: selectedStore?.name,
      }

      if (isEditing && authorization?.id) {
        await updateMutation.mutateAsync({ id: authorization.id, authorization: payload })
      } else {
        await createMutation.mutateAsync(payload)
      }

      onClose()
    } catch (error) {
      // Error is handled by the mutation
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="field">
        <label htmlFor="store_id" className="block text-sm font-medium text-gray-700 mb-1">
          Store *
        </label>
        <Dropdown
          id="store_id"
          value={selectedStoreId}
          onChange={(e) => setValue('store_id', e.value)}
          options={stores}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a store"
          className={classNames('w-full', { 'p-invalid': errors.store_id })}
          filter
          filterBy="name"
        />
        {errors.store_id && (
          <small className="p-error">{errors.store_id.message}</small>
        )}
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
          className={classNames('w-full', { 'p-invalid': errors.quantity })}
          placeholder="Enter quantity"
          mode="decimal"
          minFractionDigits={2}
          maxFractionDigits={2}
        />
        {errors.quantity && (
          <small className="p-error">{errors.quantity.message}</small>
        )}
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
        />
      </div>
    </form>
  )
}