import { LayoutDashboard, Users, Bell, Contact, ListTodo, MapPin, FileText, UserCog } from 'lucide-react';
import { DashboardPage, CareInvitationsPage, NotificationsPage, ContactsPage, RoutinesPage, GeozonesPage, MedicalRecordsPage, ProfilePage } from '../../pages';
import { type SidebarNavItem } from './sidebar.types';

export const navItems: SidebarNavItem[] = [
  {
    id: 'dashboard',
    path: '/dashboard',
    label: 'Pulpit',
    icon: LayoutDashboard,
    component: DashboardPage,
    requiresSeniorSelection: false
  },
  {
    id: 'invitations',
    path: '/invitations',
    label: 'Podopieczni',
    icon: Users,
    component: CareInvitationsPage,
    requiresSeniorSelection: false
  },
  {
    id: 'notifications',
    path: '/notifications',
    label: 'Powiadomienia',
    icon: Bell,
    component: NotificationsPage,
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
    id: 'geozones',
    path: '/geozones',
    label: 'Geostrefy',
    icon: MapPin,
    component: GeozonesPage,
    requiresSeniorSelection: true
  },
  {
    id: 'contacts',
    path: '/contacts',
    label: 'Kontakty',
    icon: Contact,
    component: ContactsPage,
    requiresSeniorSelection: true
  },
  {
    id: 'medical-records',
    path: '/medical-records',
    label: 'Historia medyczna',
    icon: FileText,
    component: MedicalRecordsPage,
    requiresSeniorSelection: true
  },
  {
    id: 'profile',
    path: '/profile',
    label: 'Konto i bezpieczeństwo',
    icon: UserCog,
    component: ProfilePage,
    requiresSeniorSelection: false
  }
];
