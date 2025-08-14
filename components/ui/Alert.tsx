import React from 'react'

export function Alert({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-yellow-50 border-l-4 border-yellow-400 p-4 ${className}`}>
      <div className="flex">
        {children}
      </div>
    </div>
  )
}

export function AlertDescription({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`ml-3 ${className}`}>
      {children}
    </div>
  )
}