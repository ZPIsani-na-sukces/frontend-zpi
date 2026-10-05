import React from 'react'
import { cn } from '../../lib/utils'

export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'neutral'

export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  icon?: React.ReactNode
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  icon,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center font-bold select-none rounded-full border'

  const sizeStyles: Record<BadgeSize, string> = {
    sm: 'text-label-small px-2 py-0.5 gap-1',
    md: 'text-label-medium px-3 py-1 gap-1.5',
  }

  const variantStyles: Record<BadgeVariant, string> = {
    primary: 'bg-primary-50 text-primary-700 border-primary-200 shadow-sm',
    secondary: 'bg-secondary-50 text-secondary-800 border-secondary-200 shadow-sm',
    success: 'bg-green-50 text-green-700 border-green-200 shadow-sm',
    warning: 'bg-orange-50 text-orange-800 border-orange-200 shadow-sm',
    error: 'bg-red-50 text-red-700 border-red-200 shadow-sm',
    neutral: 'bg-gray-50 text-gray-700 border-gray-200 shadow-sm',
  }

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}
