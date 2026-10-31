import React from 'react';
import { Lock, Unlock } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import type { ContactSettingsDto } from '../../../types/contacts.types';

interface ContactSettingsBannerProps {
  settings?: ContactSettingsDto;
  isLoading: boolean;
  isUpdating: boolean;
  onToggleLock: (locked: boolean) => void;
}

export const ContactSettingsBanner: React.FC<ContactSettingsBannerProps> = ({
  settings,
  isLoading,
  isUpdating,
  onToggleLock,
}) => {
  if (isLoading || !settings) {
    return null;
  }

  const isLocked = settings.seniorEditingLocked;

  return (
    <Card className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <div className="flex flex-col gap-0.5">
        <h3 className="text-body-medium font-bold text-on-surface">
          Edycja kontaktów przez seniora
        </h3>
        <p className="text-body-small text-gray-500">
          {isLocked
            ? 'Zablokowana — podopieczny nie może samodzielnie dodawać, edytować ani usuwać kontaktów.'
            : 'Dozwolona — podopieczny może samodzielnie zarządzać swoją książką adresową.'}
        </p>
      </div>

      <div className="shrink-0 w-full sm:w-auto flex sm:justify-end">
        <Button
          variant={isLocked ? 'secondary' : 'danger'}
          size="sm"
          isLoading={isUpdating}
          leftIcon={isLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
          onClick={() => onToggleLock(!isLocked)}
          className="w-full sm:w-auto"
        >
          {isLocked ? 'Odblokuj edycję' : 'Zablokuj edycję'}
        </Button>
      </div>
    </Card>
  );
};
