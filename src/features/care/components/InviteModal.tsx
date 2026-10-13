import React, { useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { useCreateCareInvitation } from '../../../hooks/mutations/useCare';

interface InviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InviteModal: React.FC<InviteModalProps> = ({ isOpen, onClose }) => {
  const [identifier, setIdentifier] = useState('');
  const createMutation = useCreateCareInvitation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    
    createMutation.mutate(
      { recipientIdentifier: identifier },
      {
        onSuccess: () => {
          setIdentifier('');
          onClose();
        },
      }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Zaproś seniora"
      description="Wpisz e-mail lub numer telefonu seniora, aby wysłać zaproszenie do połączenia."
      footer={
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 w-full">
          <Button 
            variant="secondary" 
            onClick={onClose} 
            disabled={createMutation.isPending}
            className="w-full sm:w-auto"
          >
            Anuluj
          </Button>
          <Button 
            onClick={handleSubmit} 
            isLoading={createMutation.isPending}
            className="w-full sm:w-auto"
          >
            Wyślij zaproszenie
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="py-2 sm:py-4">
        <Input
          label="E-mail lub numer telefonu"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="np. jan.kowalski@example.com"
          disabled={createMutation.isPending}
        />
      </form>
    </Modal>
  );
};
