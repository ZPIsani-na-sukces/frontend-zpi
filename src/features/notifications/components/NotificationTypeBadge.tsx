import React from 'react';
import { AlertTriangle, MapPin, BatteryWarning, Clock, UserPlus } from 'lucide-react';
import { Badge, type BadgeVariant } from '../../../components/ui/Badge';
import type { NotificationType } from '../../../types/notifications.types';

interface NotificationTypeBadgeProps {
  type: NotificationType;
  size?: 'sm' | 'md';
}

const config: Record<
  NotificationType,
  { label: string; variant: BadgeVariant; icon: React.ReactNode }
> = {
  sos: {
    label: 'SOS',
    variant: 'neutral',
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
  },
  geofenceExit: {
    label: 'Geostrefa',
    variant: 'neutral',
    icon: <MapPin className="w-3.5 h-3.5" />,
  },
  lowBattery: {
    label: 'Bateria',
    variant: 'neutral',
    icon: <BatteryWarning className="w-3.5 h-3.5" />,
  },
  routineReminder: {
    label: 'Zadanie',
    variant: 'neutral',
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  careInvitation: {
    label: 'Zaproszenie',
    variant: 'neutral',
    icon: <UserPlus className="w-3.5 h-3.5" />,
  },
};

export const NotificationTypeBadge: React.FC<NotificationTypeBadgeProps> = ({
  type,
  size = 'md',
}) => {
  const item = config[type];
  return (
    <Badge variant={item.variant} size={size} icon={item.icon}>
      {item.label}
    </Badge>
  );
};

