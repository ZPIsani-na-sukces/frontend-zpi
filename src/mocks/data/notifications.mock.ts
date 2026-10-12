import type { NotificationDto } from '../../types/notifications.types';

export const mockNotifications: NotificationDto[] = [
  {
    notificationId: 'notif-1',
    seniorId: 'sen-1',
    type: 'sos',
    title: 'Przycisk SOS został aktywowany!',
    message: 'Jan Kowalski wcisnął przycisk SOS na urządzeniu. Sprawdź jego lokalizację i skontaktuj się niezwłocznie.',
    createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    readAt: null,
    target: {
      kind: 'incident',
      incidentId: 'inc-101',
    },
    deliveries: [
      {
        channel: 'sms',
        status: 'delivered',
        sentAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
      },
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      },
    ],
  },
  {
    notificationId: 'notif-2',
    seniorId: 'sen-1',
    type: 'geofenceExit',
    title: 'Opuszczenie bezpiecznej strefy',
    message: 'Jan Kowalski opuścił strefę „Okolice Domu (promień 500m)”.',
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    readAt: null,
    target: {
      kind: 'incident',
      incidentId: 'inc-102',
    },
    deliveries: [
      {
        channel: 'sms',
        status: 'delivered',
        sentAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 2 * 3600 * 1000 + 45000).toISOString(),
      },
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    notificationId: 'notif-3',
    seniorId: 'sen-2',
    type: 'lowBattery',
    title: 'Niski poziom naładowania baterii',
    message: 'Bateria w telefonie Maria Wiśniewska spadła poniżej 15%. Przypomnij o podłączeniu ładowarki.',
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    readAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    target: null,
    deliveries: [
      {
        channel: 'sms',
        status: 'sent',
        sentAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
        deliveredAt: null,
      },
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    notificationId: 'notif-4',
    seniorId: 'sen-1',
    type: 'routineReminder',
    title: 'Pominięto lek poranny',
    message: 'Jan Kowalski nie potwierdził zażycia leku „Leki na ciśnienie” o 08:00.',
    createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    readAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
    target: {
      kind: 'taskOccurrence',
      occurrenceId: 'occ-201',
    },
    deliveries: [
      {
        channel: 'sms',
        status: 'delivered',
        sentAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 8 * 3600 * 1000 + 30000).toISOString(),
      },
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    notificationId: 'notif-5',
    seniorId: null,
    type: 'careInvitation',
    title: 'Nowe zaproszenie do opieki',
    message: 'Otrzymałeś zaproszenie do objęcia opieki nad nowym podopiecznym.',
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    readAt: new Date(Date.now() - 20 * 3600 * 1000).toISOString(),
    target: {
      kind: 'careInvitation',
      invitationId: 'inv-1',
    },
    deliveries: [
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    notificationId: 'notif-6',
    seniorId: 'sen-2',
    type: 'routineReminder',
    title: 'Przypomnienie o nawodnieniu',
    message: 'Maria Wiśniewska nie zarejestrowała wypicia szklanki wody w zaplanowanym oknie czasowym.',
    createdAt: new Date(Date.now() - 30 * 3600 * 1000).toISOString(),
    readAt: null,
    target: {
      kind: 'taskOccurrence',
      occurrenceId: 'occ-202',
    },
    deliveries: [
      {
        channel: 'sms',
        status: 'failed',
        sentAt: new Date(Date.now() - 30 * 3600 * 1000).toISOString(),
        deliveredAt: null,
      },
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 30 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 30 * 3600 * 1000).toISOString(),
      },
    ],
  },
  {
    notificationId: 'notif-7',
    seniorId: 'sen-1',
    type: 'geofenceExit',
    title: 'Powrót do bezpiecznej strefy',
    message: 'Jan Kowalski powrócił do strefy „Dom”.',
    createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    readAt: new Date(Date.now() - 40 * 3600 * 1000).toISOString(),
    target: null,
    deliveries: [
      {
        channel: 'sms',
        status: 'delivered',
        sentAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 48 * 3600 * 1000 + 12000).toISOString(),
      },
      {
        channel: 'inApp',
        status: 'delivered',
        sentAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
      },
    ],
  },
];

