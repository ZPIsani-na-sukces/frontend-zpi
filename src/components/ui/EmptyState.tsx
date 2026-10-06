import React from 'react'
import { cn } from '../../lib/utils'

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  action?: React.ReactNode
  children?: React.ReactNode
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, title, description, icon, action, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'text-center py-8 px-4 text-gray-500 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 flex flex-col items-center justify-center',
          className
        )}
        {...props}
      >
        {icon && <div className="text-gray-400 mb-3">{icon}</div>}
        {title && <p className="text-title-small text-gray-900 mb-1">{title}</p>}
        {description && <p className="text-body-small text-gray-500">{description}</p>}
        {children}
        {action && <div className="mt-4">{action}</div>}
      </div>
    )
  }
)

EmptyState.displayName = 'EmptyState'
