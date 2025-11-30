import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button, Input } from '../shared'
import type { Role } from '../../types/userManagement/role'

const roleSchema = z.object({
  name: z.string().min(1, 'Role name is required').max(50, 'Role name too long')
})

type RoleFormData = z.infer<typeof roleSchema>

interface RolesFormProps {
  role?: Role
  onSubmit: (data: RoleFormData) => void
  onCancel: () => void
  isLoading?: boolean
}

export const RolesForm = ({ role, onSubmit, onCancel, isLoading }: RolesFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<RoleFormData>({
    resolver: zodResolver(roleSchema),
    defaultValues: {
      name: role?.name || ''
    }
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: '400px' }}>
      <h3>{role ? 'Edit Role' : 'Add New Role'}</h3>

      <Input
        label="Role Name"
        {...register('name')}
        error={errors.name?.message}
      />

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <Button type="submit" disabled={!isValid || isLoading}>
          {isLoading ? 'Saving...' : (role ? 'Update' : 'Create')}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}