import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string
  helperText?: string
  errorText?: string
  successText?: string
  isSuccess?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  optionalTag?: string
  showCharacterCount?: boolean
  maxLength?: number
  containerClassName?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      errorText,
      successText,
      isSuccess = false,
      leftIcon,
      rightIcon,
      optionalTag,
      showCharacterCount = false,
      maxLength,
      className,
      containerClassName,
      id,
      type = 'text',
      disabled = false,
      readOnly = false,
      required = false,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false)
    const [currentLength, setCurrentLength] = useState(() => {
      if (typeof value === 'string') return value.length
      if (typeof defaultValue === 'string') return defaultValue.length
      return 0
    })

    const generatedId = React.useId()
    const inputId = id || generatedId
    const isPassword = type === 'password'
    const actualType = isPassword ? (showPassword ? 'text' : 'password') : type

    const isError = Boolean(errorText)
    const isSuccessState = isSuccess || Boolean(successText)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setCurrentLength(e.target.value.length)
      if (onChange) {
        onChange(e)
      }
    }

    const stateContainerStyles = isError
      ? 'bg-input-error-bg border-2 border-error focus-within:ring-2 focus-within:ring-error/15'
      : isSuccessState
      ? 'bg-input-success-bg border-2 border-success focus-within:ring-2 focus-within:ring-success/15'
      : disabled
      ? 'bg-background border-input-border-disabled cursor-not-allowed opacity-75'
      : readOnly
      ? 'bg-input-readonly-bg border-dashed border-input-border-subtle'
      : 'bg-surface border-input-border-subtle hover:border-primary hover:shadow-xs focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20'

    return (
      <div className={cn('flex flex-col gap-1 w-full', containerClassName)}>
        {(label || optionalTag || (showCharacterCount && maxLength)) && (
          <div className="flex items-center justify-between gap-2 px-0.5">
            {label && (
              <label
                htmlFor={inputId}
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
            <div className="flex items-center gap-2 ml-auto">
              {optionalTag && (
                <span className="text-caption text-input-placeholder">{optionalTag}</span>
              )}
              {showCharacterCount && maxLength && (
                <span className="text-caption text-input-placeholder">
                  {currentLength}/{maxLength}
                </span>
              )}
            </div>
          </div>
        )}

        <div
          className={cn(
            'flex items-center w-full h-14 px-4 py-2 rounded-xl border transition-all duration-200 ease-in-out gap-2',
            stateContainerStyles,
            className
          )}
        >
          {leftIcon && (
            <div className="text-input-helper shrink-0 flex items-center justify-center w-6 h-6">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            type={actualType}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            className={cn(
              'w-full h-full bg-transparent text-body-medium text-on-surface placeholder:text-input-placeholder placeholder:text-body-medium focus:outline-none disabled:cursor-not-allowed disabled:text-input-text-disabled',
              readOnly && 'cursor-default select-text'
            )}
            {...props}
          />

          {isPassword && !disabled && !readOnly && (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPassword((prev) => !prev)}
              className="text-input-helper hover:text-on-surface transition-colors shrink-0 p-1 rounded focus:outline-none cursor-pointer"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          )}

          {!isPassword && rightIcon && (
            <div className="text-input-helper shrink-0 flex items-center justify-center w-6 h-6">
              {rightIcon}
            </div>
          )}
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

Input.displayName = 'Input'
