import React from 'react';
import { MessageSquare, Bell } from 'lucide-react';
import { Badge, type BadgeVariant } from '../../../components/ui/Badge';
import type {
  NotificationDeliveryChannel,
  NotificationDeliveryStatus,
} from '../../../types/notifications.types';

interface NotificationDeliveryStatusBadgeProps {
  channel: NotificationDeliveryChannel;
  status: NotificationDeliveryStatus;
}

const statusConfig: Record<
  NotificationDeliveryStatus,
  { label: string; variant: BadgeVariant }
> = {
  delivered: { label: 'Doręczono', variant: 'neutral' },
  sent: { label: 'Wysłano', variant: 'neutral' },
  pending: { label: 'Oczekuje', variant: 'neutral' },
  failed: { label: 'Błąd', variant: 'neutral' },
  cancelled: { label: 'Anulowano', variant: 'neutral' },
};

export const NotificationDeliveryStatusBadge: React.FC<NotificationDeliveryStatusBadgeProps> = ({
  channel,
  status,
}) => {
  const current = statusConfig[status];
  const channelIcon =
    channel === 'sms' ? (
      <MessageSquare className="w-3 h-3" />
    ) : (
      <Bell className="w-3 h-3" />
    );
  const channelName = channel === 'sms' ? 'SMS' : 'In-App';

  return (
    <Badge variant={current.variant} size="sm" icon={channelIcon}>
      {channelName}: {current.label}
    </Badge>
  );
};

