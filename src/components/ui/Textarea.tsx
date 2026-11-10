import React, { useState } from 'react'
import { cn } from '../../lib/utils'

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  helperText?: string
  errorText?: string
  successText?: string
  isSuccess?: boolean
  optionalTag?: string
  showCharacterCount?: boolean
  containerClassName?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      errorText,
      successText,
      isSuccess = false,
      optionalTag,
      showCharacterCount = false,
      maxLength,
      className,
      containerClassName,
      id,
      disabled = false,
      readOnly = false,
      required = false,
      value,
      defaultValue,
      onChange,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const [currentLength, setCurrentLength] = useState(() => {
      if (typeof value === 'string') return value.length
      if (typeof defaultValue === 'string') return defaultValue.length
      return 0
    })

    const generatedId = React.useId()
    const textareaId = id || generatedId

    const isError = Boolean(errorText)
    const isSuccessState = isSuccess || Boolean(successText)

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
                htmlFor={textareaId}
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
            'flex w-full p-3 rounded-xl border transition-all duration-200 ease-in-out',
            stateContainerStyles
          )}
        >
          <textarea
            ref={ref}
            id={textareaId}
            rows={rows}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            className={cn(
              'w-full h-full bg-transparent text-body-medium text-on-surface placeholder:text-input-placeholder placeholder:text-body-medium focus:outline-none resize-y disabled:cursor-not-allowed disabled:text-input-text-disabled',
              readOnly && 'cursor-default select-text',
              className
            )}
            {...props}
          />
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

Textarea.displayName = 'Textarea'
