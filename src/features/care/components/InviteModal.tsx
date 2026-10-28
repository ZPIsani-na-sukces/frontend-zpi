import React from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { useCareInvitationFlow } from '../hooks/useCareInvitationFlow';
import { CareInvitationTabsContent } from './CareInvitationTabsContent';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({
  isOpen,
  onClose,
}) => {
  const flow = useCareInvitationFlow({
    onAcceptSuccess: onClose,
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Połącz z podopiecznym"
      description="Wpisz kod otrzymany od seniora lub wygeneruj własny kod zaproszenia."
      footer={
        <div className="flex justify-end w-full">
          <Button
            variant="secondary"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Zamknij
          </Button>
        </div>
      }
    >
      <CareInvitationTabsContent flow={flow} />
    </Modal>
  );
};
