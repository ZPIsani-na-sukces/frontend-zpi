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
  const baseStyles = 'inline-flex items-center font-bold select-none rounded-full'

  const sizeStyles: Record<BadgeSize, string> = {
    sm: 'text-label-small px-2 py-0.5 gap-1',
    md: 'text-label-medium px-3 py-1 gap-1.5',
  }

  const variantStyles: Record<BadgeVariant, string> = {
    primary: 'bg-primary/10 text-primary border border-primary/20',
    secondary: 'bg-secondary/15 text-secondary-variant border border-secondary/30',
    success: 'bg-success/10 text-success border border-success/20',
    warning: 'bg-warning/20 text-warning-variant border border-warning/40',
    error: 'bg-error/10 text-error border border-error/20',
    neutral: 'bg-input-border-disabled text-on-surface border border-input-border-subtle',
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
