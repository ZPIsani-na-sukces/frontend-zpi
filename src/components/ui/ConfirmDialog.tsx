import React from 'react'
import { Modal, type ModalProps } from './Modal'
import { Button, type ButtonVariant } from './Button'

export interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void | Promise<void>
  title?: React.ReactNode
  description?: React.ReactNode
  children?: React.ReactNode
  confirmText?: string
  cancelText?: string
  variant?: ButtonVariant
  isLoading?: boolean
  size?: ModalProps['size']
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Potwierdź akcję',
  description,
  children,
  confirmText = 'Potwierdź',
  cancelText = 'Anuluj',
  variant = 'danger',
  isLoading = false,
  size = 'sm',
}) => {
  const handleClose = () => {
    if (!isLoading) {
      onClose()
    }
  }

  const modalDescription = children ? description : undefined
  const content = children ?? (
    description ? (
      <p className="text-body-medium text-on-surface-variant">
        {description}
      </p>
    ) : null
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={title}
      description={modalDescription}
      size={size}
      footer={
        <>
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            variant={variant}
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </>
      }
    >
      {content}
    </Modal>
  )
}
