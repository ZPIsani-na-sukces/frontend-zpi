import React from 'react'
import { type LucideIcon } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface SidebarItemProps {
  id: string
  label: string
  icon: LucideIcon
  isActive: boolean
  isCollapsed: boolean
  onClick: () => void
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  icon: Icon,
  isActive,
  isCollapsed,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      title={isCollapsed ? label : undefined}
      aria-label={label}
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-lg px-3 py-3 text-label-medium transition-all duration-200 cursor-pointer select-none',
        isCollapsed ? 'justify-center px-0' : 'justify-start',
        isActive
          ? 'bg-primary text-on-primary shadow-xs'
          : 'text-on-surface/80 hover:bg-black/5 hover:text-on-surface'
      )}
    >
      <Icon
        className={cn(
          'h-5 w-5 shrink-0 transition-transform duration-200',
          !isActive && 'group-hover:scale-110 text-current'
        )}
      />
      {!isCollapsed && (
        <span className="truncate tracking-wide">{label}</span>
      )}
    </button>
  )
}
