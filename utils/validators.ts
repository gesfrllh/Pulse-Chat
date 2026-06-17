/**
 * Utility functions untuk validators dan formatters
 */

// Email validators
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Username validators
export const isValidUsername = (username: string, minLength = 3): boolean => {
  return username.length >= minLength && /^[a-zA-Z0-9_-]+$/.test(username)
}

// Password validators
export const isValidPassword = (password: string, minLength = 6): boolean => {
  return password.length >= minLength
}

// Password strength checker
export const getPasswordStrength = (
  password: string
): 'weak' | 'medium' | 'strong' => {
  if (password.length < 6) return 'weak'
  if (password.length < 10) return 'medium'
  if (/[A-Z]/.test(password) && /[0-9]/.test(password) && /[!@#$%^&*]/.test(password)) {
    return 'strong'
  }
  return 'medium'
}

// Format time untuk chat
export const formatChatTime = (date: Date): string => {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (diffDays === 0) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  } else if (diffDays === 1) {
    return 'Yesterday'
  } else if (diffDays < 7) {
    return `${diffDays}d ago`
  } else {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' })
  }
}

// Format message date
export const formatMessageDate = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Truncate text
export const truncateText = (text: string, length: number = 50): string => {
  return text.length > length ? text.substring(0, length) + '...' : text
}

// Get user initials
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase())
    .join('')
    .substring(0, 2)
}

// Generate color dari nama
export const generateColorFromName = (name: string): string => {
  const colors = [
    'bg-pink-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-orange-500',
    'bg-red-500',
    'bg-indigo-500',
    'bg-teal-500'
  ]
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

// Validate form object
export interface ValidateOptions {
  required?: boolean
  minLength?: number
  maxLength?: number
  pattern?: RegExp
  custom?: (value: string) => string | undefined
}

export const validateField = (
  value: string,
  options: ValidateOptions
): string | undefined => {
  if (options.required && !value.trim()) {
    return 'This field is required'
  }

  if (options.minLength && value.length < options.minLength) {
    return `Minimum ${options.minLength} characters`
  }

  if (options.maxLength && value.length > options.maxLength) {
    return `Maximum ${options.maxLength} characters`
  }

  if (options.pattern && !options.pattern.test(value)) {
    return 'Invalid format'
  }

  if (options.custom) {
    return options.custom(value)
  }

  return undefined
}
