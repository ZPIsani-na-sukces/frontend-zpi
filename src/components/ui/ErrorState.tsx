import React from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Button } from './Button'
import { EmptyState } from './EmptyState'

export interface ErrorStateProps {
  description: string
  onRetry: () => void
  title?: string
  compact?: boolean
  className?: string
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  description,
  onRetry,
  title = 'Wystąpił błąd',
  compact = false,
  className,
}) => {
  return (
    <EmptyState
      icon={<AlertCircle className={cn('text-error', compact ? 'w-8 h-8' : 'w-10 h-10')} />}
      title={title}
      description={description}
      action={
        <Button variant="secondary" size={compact ? 'sm' : undefined} onClick={onRetry}>
          Spróbuj ponownie
        </Button>
      }
      className={className}
    />
  )
}

