import { CheckCircle, Clock, XCircle } from 'lucide-react';

export const renderTaskStatus = (status: string) => {
  switch (status) {
    case 'confirmed':
      return (
        <span className="inline-flex items-center gap-1.5 text-body-small font-medium text-green-700">
          <CheckCircle className="w-4 h-4 shrink-0" />
          <span>Wykonano</span>
        </span>
      );
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1.5 text-body-small font-medium text-amber-700">
          <Clock className="w-4 h-4 shrink-0" />
          <span>Oczekuje</span>
        </span>
      );
    case 'skipped':
    case 'missed':
      return (
        <span className="inline-flex items-center gap-1.5 text-body-small font-semibold text-error">
          <XCircle className="w-4 h-4 shrink-0" />
          <span>Pominięto</span>
        </span>
      );
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1.5 text-body-small text-gray-500">
          <span>Anulowano</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-body-small text-gray-500">
          <span>{status}</span>
        </span>
      );
  }
};

export const translateType = (type: string) => {
  switch (type) {
    case 'medication':
      return 'Leki';
    case 'meal':
      return 'Posiłek';
    case 'hydration':
      return 'Nawodnienie';
    default:
      return type;
  }
};
