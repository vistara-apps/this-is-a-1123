import React from 'react'

const variants = {
  primary: 'bg-primary hover:bg-blue-600 text-white shadow-card',
  secondary: 'bg-gray-100 hover:bg-gray-200 text-text-primary',
  outline: 'border border-gray-300 hover:bg-gray-50 text-text-primary',
  destructive: 'bg-danger hover:bg-red-600 text-white',
  icon: 'p-2 hover:bg-gray-100 text-text-secondary hover:text-text-primary',
}

function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '', 
  disabled = false,
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button