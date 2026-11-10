import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';

export interface ProfileDangerZoneCardProps {
  onOpenDeleteModal: () => void;
}

export const ProfileDangerZoneCard: React.FC<ProfileDangerZoneCardProps> = ({
  onOpenDeleteModal,
}) => {
  return (
    <Card className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <div className="flex flex-col gap-0.5">
        <h3 className="text-body-medium font-bold text-on-surface">
          Usunięcie konta
        </h3>
        <p className="text-body-small text-gray-500">
          Zlecenie usunięcia konta wyloguje Cię ze wszystkich urządzeń i zaplanuje trwałe skasowanie danych po 30 dniach.
        </p>
      </div>

      <div className="shrink-0 w-full sm:w-auto flex sm:justify-end">
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={onOpenDeleteModal}
          className="w-full sm:w-auto"
        >
          Usuń konto
        </Button>
      </div>
    </Card>
  );
};
