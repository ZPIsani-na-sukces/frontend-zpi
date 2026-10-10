import React from 'react'
import { LogOut, Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface SidebarLogoutButtonProps {
  isCollapsed: boolean
  onClick: () => void
  isLoading?: boolean
  className?: string
}

export const SidebarLogoutButton: React.FC<SidebarLogoutButtonProps> = ({
  isCollapsed,
  onClick,
  isLoading = false,
  className,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      title={isCollapsed ? 'Wyloguj' : undefined}
      aria-label="Wyloguj"
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-lg px-3 py-3 text-label-medium transition-all duration-200 cursor-pointer select-none text-error hover:bg-error/10 hover:text-error-hover active:bg-error/20 disabled:cursor-not-allowed disabled:opacity-50',
        isCollapsed ? 'justify-center px-0' : 'justify-start',
        className
      )}
    >
      {isLoading ? (
        <Loader2 className="h-5 w-5 shrink-0 animate-spin" />
      ) : (
        <LogOut
          className={cn(
            'h-5 w-5 shrink-0 transition-transform duration-200',
            'group-hover:scale-110 text-current'
          )}
        />
      )}
      {!isCollapsed && (
        <span className="truncate tracking-wide font-medium">Wyloguj</span>
      )}
    </button>
  )
}

