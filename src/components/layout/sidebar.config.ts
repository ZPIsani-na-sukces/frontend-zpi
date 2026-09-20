import { Users, Contact } from 'lucide-react';
import { CareInvitationsPage, ContactsPage } from '../../pages';
import { type SidebarNavItem } from './sidebar.types';

export const navItems: SidebarNavItem[] = [
  {
    id: 'invitations',
    label: 'Podopieczni',
    icon: Users,
    component: CareInvitationsPage,
    requiresSeniorSelection: false
  },
  {
    id: 'contacts',
    label: 'Kontakty',
    icon: Contact,
    component: ContactsPage,
    requiresSeniorSelection: true
  }
];
