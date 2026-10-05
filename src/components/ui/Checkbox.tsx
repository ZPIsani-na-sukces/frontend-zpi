import React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode
  description?: string
  errorText?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      errorText,
      className,
      id,
      checked,
      defaultChecked,
      disabled = false,
      onChange,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const checkboxId = id || generatedId
    const isError = Boolean(errorText)

    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={checkboxId}
          className={cn(
            'inline-flex items-start gap-3 select-none cursor-pointer group',
            disabled && 'cursor-not-allowed opacity-60'
          )}
        >
          <div className="relative flex items-center justify-center shrink-0 mt-0.5">
            <input
              ref={ref}
              id={checkboxId}
              type="checkbox"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={disabled}
              onChange={onChange}
              className="peer sr-only"
              {...props}
            />
            <div
              className={cn(
                'w-5 h-5 rounded-md border transition-all duration-200 ease-in-out flex items-center justify-center bg-surface',
                isError ? 'border-error' : 'border-input-border-subtle group-hover:border-primary',
                'peer-checked:bg-primary peer-checked:border-primary peer-checked:text-on-primary',
                'peer-focus-visible:ring-2 peer-focus-visible:ring-primary-variant peer-focus-visible:ring-offset-2',
                'peer-disabled:bg-button-disabled-bg peer-disabled:border-input-border-disabled peer-disabled:cursor-not-allowed',
                className
              )}
            >
              <Check className="w-3.5 h-3.5 opacity-0 transition-opacity duration-150 peer-checked:opacity-100 stroke-[3]" />
            </div>
          </div>

          {(label || description) && (
            <div className="flex flex-col">
              {label && (
                <span
                  className={cn(
                    'text-body-medium font-bold',
                    isError ? 'text-error' : 'text-on-surface'
                  )}
                >
                  {label}
                </span>
              )}
              {description && (
                <span className="text-caption text-input-helper">{description}</span>
              )}
            </div>
          )}
        </label>

        {errorText && <p className="text-caption text-error pl-8">{errorText}</p>}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'
