import React from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface SelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string
  helperText?: string
  errorText?: string
  successText?: string
  isSuccess?: boolean
  optionalTag?: string
  options?: SelectOption[]
  placeholder?: string
  containerClassName?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      helperText,
      errorText,
      successText,
      isSuccess = false,
      optionalTag,
      options = [],
      placeholder,
      className,
      containerClassName,
      id,
      disabled = false,
      required = false,
      children,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const selectId = id || generatedId

    const isError = Boolean(errorText)
    const isSuccessState = isSuccess || Boolean(successText)

    const stateContainerStyles = isError
      ? 'bg-input-error-bg border-2 border-error focus-within:ring-2 focus-within:ring-error/15'
      : isSuccessState
      ? 'bg-input-success-bg border-2 border-success focus-within:ring-2 focus-within:ring-success/15'
      : disabled
      ? 'bg-background border-input-border-disabled cursor-not-allowed opacity-75'
      : 'bg-surface border-input-border-subtle hover:border-primary hover:shadow-xs focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20'

    return (
      <div className={cn('flex flex-col gap-1 w-full', containerClassName)}>
        {(label || optionalTag) && (
          <div className="flex items-center justify-between gap-2 px-0.5">
            {label && (
              <label
                htmlFor={selectId}
                className={cn(
                  'text-label-medium transition-colors duration-200',
                  isError
                    ? 'text-error'
                    : isSuccessState
                    ? 'text-success'
                    : disabled
                    ? 'text-input-text-disabled'
                    : 'text-on-surface'
                )}
              >
                {label}
                {required && <span aria-hidden="true"> *</span>}
              </label>
            )}
            {optionalTag && (
              <span className="text-caption text-input-placeholder ml-auto">
                {optionalTag}
              </span>
            )}
          </div>
        )}

        <div
          className={cn(
            'relative flex items-center w-full h-14 px-4 rounded-xl border transition-all duration-200 ease-in-out',
            stateContainerStyles
          )}
        >
          <select
            ref={ref}
            id={selectId}
            disabled={disabled}
            required={required}
            className={cn(
              'w-full h-full bg-transparent text-body-medium text-on-surface focus:outline-none appearance-none pr-8 cursor-pointer disabled:cursor-not-allowed disabled:text-input-text-disabled',
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled className="text-input-placeholder">
                {placeholder}
              </option>
            )}
            {options.length > 0
              ? options.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    className="text-on-surface bg-surface"
                  >
                    {option.label}
                  </option>
                ))
              : children}
          </select>

          <ChevronDown className="absolute right-4 w-5 h-5 text-input-helper pointer-events-none" />
        </div>

        {(errorText || successText || helperText) && (
          <div className="px-0.5 min-h-[16px]">
            {errorText ? (
              <p className="text-caption text-error">{errorText}</p>
            ) : successText ? (
              <p className="text-caption text-success">{successText}</p>
            ) : helperText ? (
              <p className="text-caption text-input-helper">{helperText}</p>
            ) : null}
          </div>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'
