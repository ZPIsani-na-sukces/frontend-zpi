import { type ComponentType } from 'react'
import { type LucideIcon } from 'lucide-react'

export interface SidebarNavItem {
  id: string
  path: string
  label: string
  icon: LucideIcon
  component?: ComponentType
  requiresSeniorSelection?: boolean
}
