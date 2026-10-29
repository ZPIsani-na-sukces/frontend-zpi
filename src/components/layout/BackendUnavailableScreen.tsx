import React from 'react';
import { WifiOff } from 'lucide-react';
import { Button } from '../ui/Button';

export interface BackendUnavailableScreenProps {
  isRetrying: boolean;
  onRetry: () => void;
}

export const BackendUnavailableScreen: React.FC<BackendUnavailableScreenProps> = ({
  isRetrying,
  onRetry,
}) => {
  return (
    <div className="min-h-dvh w-full bg-background text-on-background flex flex-col items-center justify-center p-6 text-center">
      <WifiOff className="w-12 h-12 text-error mb-4" />
      <h1 className="text-headline-small text-on-surface font-bold">
        Brak połączenia z serwerem
      </h1>
      <p className="mt-2 text-body-medium text-on-surface/70 max-w-md">
        Nie udało się nawiązać połączenia z serwerem aplikacji ZPI. Serwer może być wyłączony, w trakcie uruchamiania lub tymczasowo niedostępny.
      </p>
      <div className="mt-6">
        <Button onClick={onRetry} isLoading={isRetrying}>
          Odśwież
        </Button>
      </div>
    </div>
  );
};
