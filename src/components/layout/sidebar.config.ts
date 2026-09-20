import { LayoutDashboard, FileText } from 'lucide-react'
import { PageOne, PageTwo } from '../../pages'
import { type SidebarNavItem } from './sidebar.types'

export const navItems: SidebarNavItem[] = [
  {
    id: 'page-1',
    label: 'Page 1',
    icon: LayoutDashboard,
    component: PageOne,
  },
  {
    id: 'page-2',
    label: 'Page 2',
    icon: FileText,
    component: PageTwo,
  },
]
