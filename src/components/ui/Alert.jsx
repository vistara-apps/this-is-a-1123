import React from 'react'
import { CheckCircle, AlertCircle, XCircle, Info } from 'lucide-react'

const variants = {
  info: {
    container: 'bg-blue-50 border-blue-200 text-blue-800',
    icon: Info,
  },
  success: {
    container: 'bg-green-50 border-green-200 text-green-800',
    icon: CheckCircle,
  },
  warning: {
    container: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    icon: AlertCircle,
  },
  danger: {
    container: 'bg-red-50 border-red-200 text-red-800',
    icon: XCircle,
  },
}

function Alert({ variant = 'info', title, children, className = '' }) {
  const { container, icon: Icon } = variants[variant]

  return (
    <div className={`border rounded-lg p-4 ${container} ${className}`}>
      <div className="flex">
        <Icon className="h-5 w-5 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          {title && (
            <h3 className="text-sm font-medium mb-1">{title}</h3>
          )}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  )
}

export default Alert