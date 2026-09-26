import { Badge } from '../../components/ui/Badge';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

export const getStatusBadge = (status: string) => {
  switch (status) {
    case 'confirmed':
      return <Badge variant="success" icon={<CheckCircle className="w-4 h-4" />}>Wykonano</Badge>;
    case 'pending':
      return <Badge variant="warning" icon={<Clock className="w-4 h-4" />}>Oczekujące</Badge>;
    case 'missed':
      return <Badge variant="error" icon={<XCircle className="w-4 h-4" />}>Pominięto / Brak</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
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
