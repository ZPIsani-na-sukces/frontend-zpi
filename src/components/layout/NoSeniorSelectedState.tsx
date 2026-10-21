import React from 'react'
import { useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { EmptyState } from '../ui/EmptyState'
import { Button } from '../ui/Button'
import { cn } from '../../lib/utils'

export interface NoSeniorSelectedStateProps {
  title?: string
  description?: string
  actionLabel?: string
  className?: string
}

export const NoSeniorSelectedState: React.FC<NoSeniorSelectedStateProps> = ({
  title = 'Brak przypisanego podopiecznego',
  description = 'Nie masz jeszcze żadnego przypisanego seniora. Dodaj swojego podopiecznego, aby móc korzystać z tej sekcji.',
  actionLabel = 'Dodaj podopiecznego',
  className,
}) => {
  const navigate = useNavigate()

  return (
    <EmptyState
      icon={<UserPlus className="w-10 h-10" />}
      title={title}
      description={description}
      action={
        <Button
          leftIcon={<UserPlus className="w-4 h-4" />}
          onClick={() => navigate('/invitations')}
        >
          {actionLabel}
        </Button>
      }
      className={cn('py-12', className)}
    />
  )
}

