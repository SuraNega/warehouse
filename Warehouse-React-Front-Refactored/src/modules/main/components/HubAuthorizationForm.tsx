import { Button } from 'primereact/button'
import { InputNumber } from 'primereact/inputnumber'
import { Dropdown } from 'primereact/dropdown'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import type { HubAuthorization } from '../../../types/receipt/hubAuthorization'

const hubAuthorizationSchema = z.object({
  id: z.number().nullable(),
  dispatch_plan_item_id: z.number().nullable(),
  store_id: z.number().min(1, 'Store is required').nullable(),
  quantity: z.number().min(0.01, 'Quantity should be greater than zero').nullable(),
  authorized_by_id: z.number().nullable().optional(),
  authorization_type: z.string().optional()
})

type HubAuthorizationFormData = z.infer<typeof hubAuthorizationSchema>

interface HubAuthorizationFormProps {
  authorization?: HubAuthorization
  stores: any[]
  onSubmit: (data: HubAuthorization) => void
  onClose: () => void
}

export const HubAuthorizationForm: React.FC<HubAuthorizationFormProps> = ({
  authorization,
  stores,
  onSubmit: onFormSubmit,
  onClose
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<HubAuthorizationFormData>({
    resolver: zodResolver(hubAuthorizationSchema),
    defaultValues: {
      id: authorization?.id ?? null,
      dispatch_plan_item_id: authorization?.dispatch_plan_item_id ?? null,
      store_id: authorization?.store_id ?? null,
      quantity: authorization?.quantity ?? null,
      authorized_by_id: authorization?.authorized_by_id ?? 1,
      authorization_type: authorization?.authorization_type ?? ''
    },
    mode: 'onBlur'
  })

  const onSubmit = (data: HubAuthorizationFormData) => {
    onFormSubmit(data as HubAuthorization)
  }

  const storeOptions = stores.map(store => ({
    label: store.name,
    value: store.id
  }))

  return (
    <div className="hub-auth-form p-4">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="field mb-4">
          <label htmlFor="store_id" className="block mb-2 font-medium">
            Store <span className="text-red-500">*</span>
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
            <small className="p-error block mt-1">{errors.store_id.message}</small>
          )}
        </div>

        <div className="field mb-4">
          <label htmlFor="quantity" className="block mb-2 font-medium">
            Quantity <span className="text-red-500">*</span>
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
                placeholder="Enter quantity"
                className={`w-full ${errors.quantity ? 'p-invalid' : ''}`}
                onChange={(e) => field.onChange(e.value)}
              />
            )}
          />
          {errors.quantity && (
            <small className="p-error block mt-1">{errors.quantity.message}</small>
          )}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button
            type="submit"
            label="Save"
            icon="pi pi-check"
            disabled={!isValid}
            className="p-button-success"
          />
          <Button
            type="button"
            label="Cancel"
            icon="pi pi-times"
            onClick={onClose}
            className="p-button-secondary"
          />
        </div>
      </form>
    </div>
  )
}
