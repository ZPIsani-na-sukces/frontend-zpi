import React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'text' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: React.ReactNode
  leftIconClassName?: string
  rightIcon?: React.ReactNode
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled = false,
      leftIcon,
      leftIconClassName,
      rightIcon,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-bold transition-all duration-200 ease-in-out cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed'

    const sizeStyles: Record<ButtonSize, string> = {
      sm: 'h-9 px-3.5 text-label-medium rounded-lg gap-1.5',
      md: 'h-12 px-[22px] text-label-large rounded-xl gap-2',
      lg: 'h-14 px-7 text-label-large rounded-xl gap-2.5',
    }

    const variantStyles: Record<ButtonVariant, string> = {
      primary:
        'bg-primary text-on-primary shadow-xs hover:bg-primary-variant hover:shadow-sm active:bg-primary-variant active:shadow-none focus-visible:ring-primary-variant disabled:bg-button-disabled-bg disabled:text-button-disabled-text disabled:shadow-none',
      secondary:
        'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-on-primary hover:border-transparent active:bg-primary active:text-on-primary active:border-transparent focus-visible:ring-primary disabled:bg-transparent disabled:text-button-disabled-text disabled:border-button-disabled-bg',
      text:
        'bg-transparent text-primary px-2 hover:bg-transparent hover:text-primary-variant active:bg-button-pressed-bg active:text-primary-variant focus-visible:ring-primary disabled:bg-transparent disabled:text-button-disabled-text',
      danger:
        'bg-error text-on-error shadow-xs hover:bg-error-hover hover:shadow-sm active:bg-error-active active:shadow-none focus-visible:ring-error disabled:bg-button-disabled-bg disabled:text-button-disabled-text disabled:shadow-none',
    }

    const textButtonSizePaddingOverride = variant === 'text' ? 'px-2' : ''

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          baseStyles,
          sizeStyles[size],
          variantStyles[variant],
          textButtonSizePaddingOverride,
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 animate-spin shrink-0" />
        ) : (
          leftIcon && (
            <span className={cn('inline-flex shrink-0 items-center', leftIconClassName)}>
              {leftIcon}
            </span>
          )
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && (
          <span className="inline-flex shrink-0 items-center">{rightIcon}</span>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'
