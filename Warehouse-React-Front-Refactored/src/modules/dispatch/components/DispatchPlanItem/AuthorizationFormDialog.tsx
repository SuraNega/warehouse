import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Calendar } from 'primereact/calendar'
import { InputTextarea } from 'primereact/inputtextarea'
import { classNames } from 'primereact/utils'
import { useDownloadAuthorization } from '../../../../hooks/useDispatchApi'

const authorizationSchema = z.object({
  authorized_by: z.string().min(1, 'Authorized by is required'),
  authorized_date: z.date({ required_error: 'Authorization date is required' }),
  remarks: z.string().optional(),
  transporter_name: z.string().min(1, 'Transporter name is required'),
  vehicle_number: z.string().min(1, 'Vehicle number is required'),
  driver_name: z.string().min(1, 'Driver name is required'),
  driver_license: z.string().min(1, 'Driver license is required'),
})

type AuthorizationFormData = z.infer<typeof authorizationSchema>

interface AuthorizationFormDialogProps {
  visible: boolean
  onHide: () => void
  authorizationType: 'Issue' | 'Receipt'
  dispatchPlanId: number
}

export const AuthorizationFormDialog: React.FC<AuthorizationFormDialogProps> = ({
  visible,
  onHide,
  authorizationType,
  dispatchPlanId
}) => {
  const downloadMutation = useDownloadAuthorization()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
    reset,
  } = useForm<AuthorizationFormData>({
    resolver: zodResolver(authorizationSchema),
    defaultValues: {
      authorized_by: '',
      authorized_date: new Date(),
      remarks: '',
      transporter_name: '',
      vehicle_number: '',
      driver_name: '',
      driver_license: '',
    },
  })

  const authorizedDate = watch('authorized_date')

  const onSubmit = async (data: AuthorizationFormData) => {
    try {
      const payload = {
        authorization_type: authorizationType,
        dispatch_plan_id: dispatchPlanId,
        authorized_by: data.authorized_by,
        authorized_date: data.authorized_date.toISOString().split('T')[0], // Format as YYYY-MM-DD
        remarks: data.remarks || '',
        transporter_name: data.transporter_name,
        vehicle_number: data.vehicle_number,
        driver_name: data.driver_name,
        driver_license: data.driver_license,
      }

      await downloadMutation.mutateAsync(payload)
      onHide()
      reset()
    } catch (error) {
      // Error is handled by the mutation
    }
  }

  const handleHide = () => {
    onHide()
    reset()
  }

  const footer = (
    <div className="flex justify-end gap-2">
      <Button
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text p-button-secondary"
        onClick={handleHide}
      />
      <Button
        label={`Generate ${authorizationType} Authorization`}
        icon="pi pi-download"
        loading={isSubmitting || downloadMutation.isPending}
        className="p-button-primary"
        onClick={handleSubmit(onSubmit)}
      />
    </div>
  )

  return (
    <Dialog
      header={`${authorizationType} Authorization Form`}
      visible={visible}
      onHide={handleHide}
      style={{ width: '600px' }}
      modal
      closable
      footer={footer}
    >
      <form className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="field">
            <label htmlFor="authorized_by" className="block text-sm font-medium text-gray-700 mb-1">
              Authorized By *
            </label>
            <InputText
              id="authorized_by"
              {...register('authorized_by')}
              className={classNames('w-full', { 'p-invalid': errors.authorized_by })}
              placeholder="Enter authorized person name"
            />
            {errors.authorized_by && (
              <small className="p-error">{errors.authorized_by.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="authorized_date" className="block text-sm font-medium text-gray-700 mb-1">
              Authorization Date *
            </label>
            <Calendar
              id="authorized_date"
              value={authorizedDate}
              onChange={(e) => setValue('authorized_date', e.value as Date)}
              className={classNames('w-full', { 'p-invalid': errors.authorized_date })}
              dateFormat="yy-mm-dd"
              showIcon
              maxDate={new Date()}
            />
            {errors.authorized_date && (
              <small className="p-error">{errors.authorized_date.message}</small>
            )}
          </div>
        </div>

        <div className="field">
          <label htmlFor="remarks" className="block text-sm font-medium text-gray-700 mb-1">
            Remarks
          </label>
          <InputTextarea
            id="remarks"
            {...register('remarks')}
            className="w-full"
            rows={3}
            placeholder="Enter any additional remarks"
          />
        </div>

        <div className="border-t pt-4">
          <h4 className="text-lg font-medium text-gray-900 mb-4">Transportation Details</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="field">
              <label htmlFor="transporter_name" className="block text-sm font-medium text-gray-700 mb-1">
                Transporter Name *
              </label>
              <InputText
                id="transporter_name"
                {...register('transporter_name')}
                className={classNames('w-full', { 'p-invalid': errors.transporter_name })}
                placeholder="Enter transporter name"
              />
              {errors.transporter_name && (
                <small className="p-error">{errors.transporter_name.message}</small>
              )}
            </div>

            <div className="field">
              <label htmlFor="vehicle_number" className="block text-sm font-medium text-gray-700 mb-1">
                Vehicle Number *
              </label>
              <InputText
                id="vehicle_number"
                {...register('vehicle_number')}
                className={classNames('w-full', { 'p-invalid': errors.vehicle_number })}
                placeholder="Enter vehicle number"
              />
              {errors.vehicle_number && (
                <small className="p-error">{errors.vehicle_number.message}</small>
              )}
            </div>

            <div className="field">
              <label htmlFor="driver_name" className="block text-sm font-medium text-gray-700 mb-1">
                Driver Name *
              </label>
              <InputText
                id="driver_name"
                {...register('driver_name')}
                className={classNames('w-full', { 'p-invalid': errors.driver_name })}
                placeholder="Enter driver name"
              />
              {errors.driver_name && (
                <small className="p-error">{errors.driver_name.message}</small>
              )}
            </div>

            <div className="field">
              <label htmlFor="driver_license" className="block text-sm font-medium text-gray-700 mb-1">
                Driver License *
              </label>
              <InputText
                id="driver_license"
                {...register('driver_license')}
                className={classNames('w-full', { 'p-invalid': errors.driver_license })}
                placeholder="Enter driver license number"
              />
              {errors.driver_license && (
                <small className="p-error">{errors.driver_license.message}</small>
              )}
            </div>
          </div>
        </div>
      </form>
    </Dialog>
  )
}