/**
 * Application configuration
 * Uses Vite environment variables
 */

export const config = {
  // API Configuration
  api: {
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
    timeout: 10000,
  },

  // Application settings
  app: {
    name: 'Warehouse Management System',
    version: '1.0.0',
    environment: import.meta.env.VITE_APP_ENV || 'development',
  },

  // Authentication
  auth: {
    tokenKey: import.meta.env.VITE_AUTH_TOKEN_KEY || 'auth_token',
    refreshTokenKey: 'refresh_token',
  },

  // Feature flags
  features: {
    mockMode: import.meta.env.DEV,
    enableAnalytics: false,
    enableNotifications: true,
  },

  // UI Configuration
  ui: {
    theme: 'lara-light-blue',
    dateFormat: 'MM/dd/yyyy',
    timeFormat: 'HH:mm:ss',
    pagination: {
      defaultPageSize: 10,
      pageSizeOptions: [5, 10, 25, 50],
    },
  },

  // Validation rules
  validation: {
    password: {
      minLength: 8,
      requireUppercase: true,
      requireLowercase: true,
      requireNumbers: true,
    },
    receipt: {
      maxItems: 1000,
      autoAllocation: false,
    },
  },
} as const

// Environment-specific configurations
export const getEnvConfig = () => {
  const env = config.app.environment

  switch (env) {
    case 'production':
      return {
        ...config,
        api: {
          ...config.api,
          baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.wms.com',
        },
        features: {
          ...config.features,
          enableAnalytics: true,
        },
      }

    case 'staging':
      return {
        ...config,
        api: {
          ...config.api,
          baseURL: import.meta.env.VITE_API_BASE_URL || 'https://staging-api.wms.com',
        },
      }

    default: // development
      return config
  }
}

export default getEnvConfig()