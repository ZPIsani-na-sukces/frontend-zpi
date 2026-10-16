import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: React.ReactNode
  description?: React.ReactNode
  children: React.ReactNode
  footer?: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'lg',
  className,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizeStyles: Record<'sm' | 'md' | 'lg' | 'xl', string> = {
    sm: 'max-w-[384px]',
    md: 'max-w-[512px]',
    lg: 'max-w-[672px]',
    xl: 'max-w-[896px]',
  }

  return createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-on-surface/60 backdrop-blur-[2px] transition-opacity" onClick={onClose} />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-4">
        <div
          role="dialog"
          aria-modal="true"
          className={cn(
            'relative w-full bg-surface rounded-[16px] shadow-xl z-10 flex flex-col max-h-[calc(100dvh-2rem)] sm:max-h-[90vh] my-4 sm:my-8 overflow-hidden transition-all',
            sizeStyles[size],
            className
          )}
        >
          <div className="flex items-start justify-between p-4 sm:p-6 pb-3 sm:pb-4 border-b border-input-border-subtle/60">
            <div className="flex flex-col space-y-1 pr-3 sm:pr-4">
              {title && <h2 className="text-title-medium sm:text-title-large font-bold text-on-surface">{title}</h2>}
              {description && <p className="text-body-small text-input-helper">{description}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-input-helper hover:text-on-surface rounded-md hover:bg-background transition-colors cursor-pointer shrink-0"
              aria-label="Zamknij"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 sm:p-6 overflow-y-auto flex-1">{children}</div>

          {footer && (
            <div className="flex items-center justify-end gap-3 p-4 sm:p-6 pt-3 sm:pt-4 border-t border-input-border-subtle/60 bg-background/50">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}
