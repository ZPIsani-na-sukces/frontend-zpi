import { Badge, type BadgeSize } from '../../components/ui/Badge';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

export const getStatusBadge = (status: string, size: BadgeSize = 'md') => {
  switch (status) {
    case 'confirmed':
      return <Badge variant="success" size={size} icon={<CheckCircle className={size === 'sm' ? "w-3.5 h-3.5" : "w-4 h-4"} />}>Wykonano</Badge>;
    case 'pending':
      return <Badge variant="warning" size={size} icon={<Clock className={size === 'sm' ? "w-3.5 h-3.5" : "w-4 h-4"} />}>Oczekuje</Badge>;
    case 'skipped':
    case 'missed':
      return <Badge variant="error" size={size} icon={<XCircle className={size === 'sm' ? "w-3.5 h-3.5" : "w-4 h-4"} />}>Pominięto</Badge>;
    case 'cancelled':
      return <Badge variant="neutral" size={size}>Anulowano</Badge>;
    default:
      return <Badge variant="neutral" size={size}>{status}</Badge>;
  }
};

export const translateType = (type: string) => {
  switch(type) {
    case 'medication': return 'Leki';
    case 'meal': return 'Posiłek';
    case 'hydration': return 'Nawodnienie';
    default: return type;
  }
};
