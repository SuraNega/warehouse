import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { classNames } from 'primereact/utils'
import type { GinFormData } from '../../../../types/dispatch/ginForm'

const ginFormSchema = z.object({
  receipt_no: z.string().min(1, 'Receipt number is required'),
  department: z.string().optional(),
  account_no: z.string().optional(),
  wt_bridge_ticket_no: z.string().optional(),
  container_type: z.string().min(1, 'Container type is required'),
  no_of_containers: z.string().min(1, 'Number of containers is required'),
  gross: z.string().min(1, 'Gross weight is required'),
  net: z.string().optional(),
  license_no: z.string().min(1, 'License number is required'),
  driver_region: z.string().min(1, 'Driver region is required'),
  driver_woreda: z.string().min(1, 'Driver woreda is required'),
  driver_kebele: z.string().optional(),
  driver_house_no: z.string().optional(),
  driver_id_no: z.string().min(1, 'Driver ID number is required'),
})

type GinFormInputs = z.infer<typeof ginFormSchema>

interface GinFormDialogProps {
  visible: boolean
  onHide: () => void
  onSubmit: (data: GinFormData) => void
  loading?: boolean
}

export const GinFormDialog: React.FC<GinFormDialogProps> = ({
  visible,
  onHide,
  onSubmit,
  loading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<GinFormInputs>({
    resolver: zodResolver(ginFormSchema),
    defaultValues: {
      receipt_no: '',
      department: '',
      account_no: '',
      wt_bridge_ticket_no: '',
      container_type: '',
      no_of_containers: '',
      gross: '',
      net: '',
      license_no: '',
      driver_region: '',
      driver_woreda: '',
      driver_kebele: '',
      driver_house_no: '',
      driver_id_no: '',
    },
  })

  const handleFormSubmit = (data: GinFormInputs) => {
    onSubmit(data)
  }

  const handleHide = () => {
    reset()
    onHide()
  }

  const footer = (
    <div className="flex justify-end gap-2">
      <Button
        type="button"
        label="Cancel"
        icon="pi pi-times"
        className="p-button-text p-button-secondary"
        onClick={handleHide}
      />
      <Button
        type="submit"
        label="Save"
        icon="pi pi-save"
        loading={isSubmitting || loading}
        className="p-button-success"
        onClick={handleSubmit(handleFormSubmit)}
      />
    </div>
  )

  return (
    <Dialog
      header="GIN"
      visible={visible}
      onHide={handleHide}
      footer={footer}
      className="w-full max-w-2xl"
      modal
      closable={!loading}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="field">
            <label htmlFor="receipt_no" className="block text-sm font-medium text-gray-700 mb-1">
              Receipt No *
            </label>
            <InputText
              id="receipt_no"
              {...register('receipt_no')}
              className={classNames('w-full', { 'p-invalid': errors.receipt_no })}
              placeholder="Enter receipt number"
            />
            {errors.receipt_no && (
              <small className="p-error">{errors.receipt_no.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
              Department
            </label>
            <InputText
              id="department"
              {...register('department')}
              className={classNames('w-full', { 'p-invalid': errors.department })}
              placeholder="Enter department"
            />
            {errors.department && (
              <small className="p-error">{errors.department.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="account_no" className="block text-sm font-medium text-gray-700 mb-1">
              Account No
            </label>
            <InputText
              id="account_no"
              {...register('account_no')}
              className={classNames('w-full', { 'p-invalid': errors.account_no })}
              placeholder="Enter account number"
            />
            {errors.account_no && (
              <small className="p-error">{errors.account_no.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="wt_bridge_ticket_no" className="block text-sm font-medium text-gray-700 mb-1">
              Weight Bridge Ticket No
            </label>
            <InputText
              id="wt_bridge_ticket_no"
              {...register('wt_bridge_ticket_no')}
              className={classNames('w-full', { 'p-invalid': errors.wt_bridge_ticket_no })}
              placeholder="Enter weight bridge ticket number"
            />
            {errors.wt_bridge_ticket_no && (
              <small className="p-error">{errors.wt_bridge_ticket_no.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="container_type" className="block text-sm font-medium text-gray-700 mb-1">
              Container Type *
            </label>
            <InputText
              id="container_type"
              {...register('container_type')}
              className={classNames('w-full', { 'p-invalid': errors.container_type })}
              placeholder="Enter container type"
            />
            {errors.container_type && (
              <small className="p-error">{errors.container_type.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="no_of_containers" className="block text-sm font-medium text-gray-700 mb-1">
              Number of Containers *
            </label>
            <InputText
              id="no_of_containers"
              {...register('no_of_containers')}
              className={classNames('w-full', { 'p-invalid': errors.no_of_containers })}
              placeholder="Enter number of containers"
            />
            {errors.no_of_containers && (
              <small className="p-error">{errors.no_of_containers.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="gross" className="block text-sm font-medium text-gray-700 mb-1">
              Gross *
            </label>
            <InputText
              id="gross"
              {...register('gross')}
              className={classNames('w-full', { 'p-invalid': errors.gross })}
              placeholder="Enter gross weight"
            />
            {errors.gross && (
              <small className="p-error">{errors.gross.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="net" className="block text-sm font-medium text-gray-700 mb-1">
              Net
            </label>
            <InputText
              id="net"
              {...register('net')}
              className={classNames('w-full', { 'p-invalid': errors.net })}
              placeholder="Enter net weight"
            />
            {errors.net && (
              <small className="p-error">{errors.net.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="license_no" className="block text-sm font-medium text-gray-700 mb-1">
              License No *
            </label>
            <InputText
              id="license_no"
              {...register('license_no')}
              className={classNames('w-full', { 'p-invalid': errors.license_no })}
              placeholder="Enter license number"
            />
            {errors.license_no && (
              <small className="p-error">{errors.license_no.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="driver_region" className="block text-sm font-medium text-gray-700 mb-1">
              Driver Region *
            </label>
            <InputText
              id="driver_region"
              {...register('driver_region')}
              className={classNames('w-full', { 'p-invalid': errors.driver_region })}
              placeholder="Enter driver region"
            />
            {errors.driver_region && (
              <small className="p-error">{errors.driver_region.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="driver_woreda" className="block text-sm font-medium text-gray-700 mb-1">
              Driver Woreda *
            </label>
            <InputText
              id="driver_woreda"
              {...register('driver_woreda')}
              className={classNames('w-full', { 'p-invalid': errors.driver_woreda })}
              placeholder="Enter driver woreda"
            />
            {errors.driver_woreda && (
              <small className="p-error">{errors.driver_woreda.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="driver_kebele" className="block text-sm font-medium text-gray-700 mb-1">
              Driver Kebele
            </label>
            <InputText
              id="driver_kebele"
              {...register('driver_kebele')}
              className={classNames('w-full', { 'p-invalid': errors.driver_kebele })}
              placeholder="Enter driver kebele"
            />
            {errors.driver_kebele && (
              <small className="p-error">{errors.driver_kebele.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="driver_house_no" className="block text-sm font-medium text-gray-700 mb-1">
              Driver House No
            </label>
            <InputText
              id="driver_house_no"
              {...register('driver_house_no')}
              className={classNames('w-full', { 'p-invalid': errors.driver_house_no })}
              placeholder="Enter driver house number"
            />
            {errors.driver_house_no && (
              <small className="p-error">{errors.driver_house_no.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="driver_id_no" className="block text-sm font-medium text-gray-700 mb-1">
              Driver ID No *
            </label>
            <InputText
              id="driver_id_no"
              {...register('driver_id_no')}
              className={classNames('w-full', { 'p-invalid': errors.driver_id_no })}
              placeholder="Enter driver ID number"
            />
            {errors.driver_id_no && (
              <small className="p-error">{errors.driver_id_no.message}</small>
            )}
          </div>
        </div>
      </form>
    </Dialog>
  )
}