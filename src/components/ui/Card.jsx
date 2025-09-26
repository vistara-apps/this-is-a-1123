import React from 'react'

const variants = {
  default: 'bg-surface border border-gray-200 shadow-card',
  featured: 'bg-surface border-2 border-primary shadow-modal',
  outline: 'border border-gray-300',
}

function Card({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) {
  return (
    <div 
      className={`rounded-lg p-4 sm:p-6 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card