import { ListTodo, MapPin, FileText, Contact, type LucideIcon } from 'lucide-react';
import type { NotificationType } from '../../types/notifications.types';
import type { OccurrenceStatus } from '../../types/routines.types';

export const DASHBOARD_ROUTES = {
  notifications: '/notifications',
  routines: '/routines',
  geozones: '/geozones',
  medicalRecords: '/medical-records',
  contacts: '/contacts',
} as const;

export const DASHBOARD_FETCH_LIMITS = {
  incidents: 20,
  notifications: 10,
  occurrences: 25,
} as const;

export const DASHBOARD_VISIBLE_ITEMS = {
  notifications: 6,
  tasks: 6,
} as const;

export const LOW_BATTERY_THRESHOLD_PERCENT = 20;

export const NOTIFICATION_TYPE_LABELS: Record<NotificationType, string> = {
  sos: 'SOS',
  geofenceExit: 'Geostrefa — wyjście',
  geofenceEntry: 'Geostrefa — wejście',
  lowBattery: 'Bateria',
  routineReminder: 'Zadanie',
  careInvitation: 'Zaproszenie',
};

export const TASK_STATUS_PRIORITY: Record<OccurrenceStatus, number> = {
  pending: 0,
  missed: 1,
  skipped: 2,
  confirmed: 3,
  cancelled: 4,
};

export interface QuickNavItem {
  id: string;
  title: string;
  description: string;
  path: string;
  icon: LucideIcon;
}

export const QUICK_NAV_ITEMS: readonly QuickNavItem[] = [
  {
    id: 'routines',
    title: 'Zadania',
    description: 'Harmonogram leków, posiłków i nawodnienia',
    path: DASHBOARD_ROUTES.routines,
    icon: ListTodo,
  },
  {
    id: 'geozones',
    title: 'Geostrefy',
    description: 'Obszary bezpieczne i adres domowy',
    path: DASHBOARD_ROUTES.geozones,
    icon: MapPin,
  },
  {
    id: 'medical-records',
    title: 'Historia medyczna',
    description: 'Dokumentacja, badania i wypisy',
    path: DASHBOARD_ROUTES.medicalRecords,
    icon: FileText,
  },
  {
    id: 'contacts',
    title: 'Kontakty',
    description: 'Książka adresowa i numery bliskich',
    path: DASHBOARD_ROUTES.contacts,
    icon: Contact,
  },
];

