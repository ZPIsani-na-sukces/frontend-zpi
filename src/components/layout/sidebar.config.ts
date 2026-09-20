import { Users } from 'lucide-react';
import { CareInvitationsPage } from '../../pages';
import { type SidebarNavItem } from './sidebar.types';

export const navItems: SidebarNavItem[] = [
  {
    id: 'invitations',
    label: 'Podopieczni',
    icon: Users,
    component: CareInvitationsPage,
    requiresSeniorSelection: false
  }
];
