/**
 * Validation utility functions
 */

// Email validation
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Phone number validation (basic)
export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

// Required field validation
export const isRequired = (value: any): boolean => {
  if (typeof value === 'string') {
    return value.trim().length > 0
  }
  return value != null && value !== undefined
}

// Minimum length validation
export const hasMinLength = (value: string, minLength: number): boolean => {
  return value.length >= minLength
}

// Maximum length validation
export const hasMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength
}

// Numeric validation
export const isNumeric = (value: string): boolean => {
  return !isNaN(Number(value)) && !isNaN(parseFloat(value))
}

// Positive number validation
export const isPositiveNumber = (value: number): boolean => {
  return value > 0
}

// Date validation
export const isValidDate = (dateString: string): boolean => {
  const date = new Date(dateString)
  return !isNaN(date.getTime())
}

// Future date validation
export const isFutureDate = (dateString: string): boolean => {
  const date = new Date(dateString)
  const now = new Date()
  return date > now
}

// Password strength validation
export const isStrongPassword = (password: string): boolean => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
  return strongPasswordRegex.test(password)
}

// URL validation
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Alphanumeric validation
export const isAlphanumeric = (value: string): boolean => {
  return /^[a-zA-Z0-9]+$/.test(value)
}

// Contains only letters validation
export const isAlphabetic = (value: string): boolean => {
  return /^[a-zA-Z\s]+$/.test(value)
}

// Custom validation result type
export interface ValidationResult {
  isValid: boolean
  message?: string
}

// Combined validation function
export const validateField = (
  value: any,
  rules: Array<{
    validator: (val: any) => boolean
    message: string
  }>
): ValidationResult => {
  for (const rule of rules) {
    if (!rule.validator(value)) {
      return { isValid: false, message: rule.message }
    }
  }
  return { isValid: true }
}

// Form validation helper
export const validateForm = (
  fields: Record<string, any>,
  validationRules: Record<string, Array<{
    validator: (val: any) => boolean
    message: string
  }>>
): Record<string, ValidationResult> => {
  const results: Record<string, ValidationResult> = {}

  for (const [fieldName, rules] of Object.entries(validationRules)) {
    results[fieldName] = validateField(fields[fieldName], rules)
  }

  return results
}