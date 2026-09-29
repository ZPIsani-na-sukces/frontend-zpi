import { Users, Contact, ListTodo } from 'lucide-react';
import { CareInvitationsPage, ContactsPage, RoutinesPage } from '../../pages';
import { type SidebarNavItem } from './sidebar.types';

export const navItems: SidebarNavItem[] = [
  {
    id: 'invitations',
    path: '/invitations',
    label: 'Podopieczni',
    icon: Users,
    component: CareInvitationsPage,
    requiresSeniorSelection: false
  },
  {
    id: 'routines',
    path: '/routines',
    label: 'Zadania',
    icon: ListTodo,
    component: RoutinesPage,
    requiresSeniorSelection: true
  },
  {
    id: 'contacts',
    path: '/contacts',
    label: 'Kontakty',
    icon: Contact,
    component: ContactsPage,
    requiresSeniorSelection: true
  }
];
