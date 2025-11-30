import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { classNames } from 'primereact/utils'
import type { User } from '../../../../types/auth/user'
import { useCreateUser, useUpdateUser } from '../../../../hooks/useUserApi'

const userSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  phone_number: z.string().min(1, 'Phone number is required').regex(
    /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
    'Invalid phone number format'
  ),
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
  password: z.string().optional(),
  password_confirmation: z.string().optional(),
  application_prefix: z.string(),
}).refine((data) => {
  if (!data.password && !data.password_confirmation) return true
  return data.password === data.password_confirmation
}, {
  message: "Passwords don't match",
  path: ["password_confirmation"],
})

type UserFormData = z.infer<typeof userSchema>

interface UserFormProps {
  user?: User
  applicationPrefix: string
  onClose: () => void
}

export const UserForm: React.FC<UserFormProps> = ({ user, applicationPrefix, onClose }) => {
  const isEditing = !!user

  const createUserMutation = useCreateUser()
  const updateUserMutation = useUpdateUser()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      phone_number: user?.phone_number || '',
      email: user?.email || '',
      password: '',
      password_confirmation: '',
      application_prefix: applicationPrefix,
    },
  })


  useEffect(() => {
    if (user) {
      reset({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        phone_number: user.phone_number || '',
        email: user.email || '',
        password: '',
        password_confirmation: '',
        application_prefix: applicationPrefix,
      })
    }
  }, [user, reset, applicationPrefix])

  const onSubmit = async (data: UserFormData) => {
    try {
      const payload = {
        ...data,
        id: user?.id,
      }

      if (isEditing) {
        // For editing, don't include password fields if they're empty
        const updatePayload = { ...payload }
        if (!data.password) {
          delete updatePayload.password
          delete updatePayload.password_confirmation
        }
        await updateUserMutation.mutateAsync({ id: user.id!, user: updatePayload })
      } else {
        await createUserMutation.mutateAsync(payload)
      }

      onClose()
    } catch (error) {
      // Error is handled by the mutation
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="field">
          <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">
            First Name *
          </label>
          <InputText
            id="first_name"
            {...register('first_name')}
            className={classNames('w-full', { 'p-invalid': errors.first_name })}
            placeholder="Enter first name"
          />
          {errors.first_name && (
            <small className="p-error">{errors.first_name.message}</small>
          )}
        </div>

        <div className="field">
          <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">
            Last Name *
          </label>
          <InputText
            id="last_name"
            {...register('last_name')}
            className={classNames('w-full', { 'p-invalid': errors.last_name })}
            placeholder="Enter last name"
          />
          {errors.last_name && (
            <small className="p-error">{errors.last_name.message}</small>
          )}
        </div>
      </div>

      <div className="field">
        <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number *
        </label>
        <InputText
          id="phone_number"
          {...register('phone_number')}
          className={classNames('w-full', { 'p-invalid': errors.phone_number })}
          placeholder="Enter phone number"
        />
        {errors.phone_number && (
          <small className="p-error">{errors.phone_number.message}</small>
        )}
      </div>

      <div className="field">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email *
        </label>
        <InputText
          id="email"
          type="email"
          {...register('email')}
          className={classNames('w-full', { 'p-invalid': errors.email })}
          placeholder="Enter email address"
        />
        {errors.email && (
          <small className="p-error">{errors.email.message}</small>
        )}
      </div>

      {!isEditing && (
        <>
          <div className="field">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password *
            </label>
            <Password
              id="password"
              {...register('password')}
              className={classNames('w-full', { 'p-invalid': errors.password })}
              placeholder="Enter password"
              toggleMask
              feedback={false}
              inputClassName="w-full"
            />
            {errors.password && (
              <small className="p-error">{errors.password.message}</small>
            )}
          </div>

          <div className="field">
            <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password *
            </label>
            <Password
              id="password_confirmation"
              {...register('password_confirmation')}
              className={classNames('w-full', { 'p-invalid': errors.password_confirmation })}
              placeholder="Confirm password"
              toggleMask
              feedback={false}
              inputClassName="w-full"
            />
            {errors.password_confirmation && (
              <small className="p-error">{errors.password_confirmation.message}</small>
            )}
          </div>
        </>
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
          loading={isSubmitting || createUserMutation.isPending || updateUserMutation.isPending}
          className="p-button-primary"
        />
      </div>
    </form>
  )
}