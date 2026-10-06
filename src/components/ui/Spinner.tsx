import React from 'react'
import { cn } from '../../lib/utils'

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export type SpinnerVariant =
  | 'primary'
  | 'secondary'
  | 'warning'
  | 'error'
  | 'success'
  | 'neutral'
  | 'white'
  | 'current'

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: SpinnerSize
  variant?: SpinnerVariant
  label?: string
}

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  (
    {
      className,
      size = 'md',
      variant = 'primary',
      label = 'Ładowanie...',
      ...props
    },
    ref
  ) => {
    const baseStyles = 'inline-block animate-spin rounded-full'

    const sizeStyles: Record<SpinnerSize, string> = {
      xs: 'h-3 w-3 border-b',
      sm: 'h-4 w-4 border-b-2',
      md: 'h-8 w-8 border-b-2',
      lg: 'h-12 w-12 border-b-2',
      xl: 'h-16 w-16 border-b-4',
    }

    const variantStyles: Record<SpinnerVariant, string> = {
      primary: 'border-primary-600',
      secondary: 'border-secondary-600',
      warning: 'border-orange-500',
      error: 'border-red-600',
      success: 'border-green-600',
      neutral: 'border-gray-500',
      white: 'border-white',
      current: 'border-current',
    }

    return (
      <div
        ref={ref}
        role="status"
        aria-label={label}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        {...props}
      >
        <span className="sr-only">{label}</span>
      </div>
    )
  }
)

Spinner.displayName = 'Spinner'
