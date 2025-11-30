// Shared types used across the application

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export interface SelectOption {
  label: string
  value: string | number
  disabled?: boolean
}

export interface TableColumn<T = any> {
  key: keyof T | string
  header: string
  sortable?: boolean
  width?: string
  render?: (value: any, row: T) => React.ReactNode
}

export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'date'
  required?: boolean
  placeholder?: string
  options?: SelectOption[]
  validation?: {
    minLength?: number
    maxLength?: number
    pattern?: RegExp
    custom?: (value: any) => boolean
  }
}

export interface User {
  id: number
  name: string
  email: string
  role: string
  avatar?: string
}

export interface NotificationItem {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  timestamp: Date
  read: boolean
}

export interface BreadcrumbItem {
  label: string
  url?: string
  active?: boolean
}

// Generic entity with audit fields
export interface AuditableEntity {
  id?: number
  created_at?: string
  updated_at?: string
  created_by?: number
  updated_by?: number
}

// Status types used across modules
export type EntityStatus = 'active' | 'inactive' | 'pending' | 'completed' | 'cancelled'

// Priority levels
export type Priority = 'low' | 'medium' | 'high' | 'urgent'