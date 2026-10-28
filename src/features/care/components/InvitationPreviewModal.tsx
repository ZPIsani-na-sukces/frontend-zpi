import React from 'react';
import { UserCheck, AlertCircle } from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import type { InvitationPreviewDto } from '../../../types/care.types';
import { formatInvitationCodeDisplay } from '../utils/careInvitationUtils';

export interface InvitationPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  code: string;
  preview: InvitationPreviewDto | null;
  isAccepting: boolean;
  acceptErrorMessage: string | null;
  onAccept: () => void;
}

export const InvitationPreviewModal: React.FC<InvitationPreviewModalProps> = ({
  isOpen,
  onClose,
  code,
  preview,
  isAccepting,
  acceptErrorMessage,
  onAccept,
}) => {
  if (!preview) return null;

  const isSenior = preview.sender.role === 'senior';
  const roleLabel = isSenior ? 'Senior' : 'Opiekun';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      title="Potwierdź połączenie"
      description="Sprawdź dane osoby zapraszającej przed zatwierdzeniem."
      footer={
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5 w-full">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={onClose}
            disabled={isAccepting}
            className="w-full sm:w-auto"
          >
            Anuluj
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            leftIcon={<UserCheck className="w-4 h-4" />}
            onClick={onAccept}
            isLoading={isAccepting}
            className="w-full sm:w-auto"
          >
            Zatwierdź połączenie
          </Button>
        </div>
      }
    >
      <div className="flex flex-col items-center text-center gap-4 py-2">
        <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-headline-small font-bold shrink-0">
          {preview.sender.firstName.charAt(0).toUpperCase()}
        </div>

        <div className="flex flex-col items-center gap-1">
          <h3 className="text-title-large font-bold text-on-surface">
            {preview.sender.firstName}
          </h3>
          <span className="text-body-small text-input-helper">
            Rola: <strong className="text-on-surface">{roleLabel}</strong>
          </span>
        </div>

        <div className="w-full p-3.5 rounded-xl bg-background border border-input-border-subtle text-body-small text-input-helper">
          Kod zaproszenia:{' '}
          <strong className="text-on-surface font-bold tracking-wider tabular-nums">
            {formatInvitationCodeDisplay(code)}
          </strong>
        </div>

        {acceptErrorMessage && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3 rounded-xl bg-input-error-bg border border-error/30 text-error text-body-small text-left w-full"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{acceptErrorMessage}</span>
          </div>
        )}
      </div>
    </Modal>
  );
};

