import React, { useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export interface DeleteAccountModalProps {
  isOpen: boolean;
  isDeleting: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onConfirm: (password: string) => void;
}

export const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  isOpen,
  isDeleting,
  errorMessage,
  onClose,
  onConfirm,
}) => {
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) {
      setValidationError('Wprowadź hasło, aby potwierdzić');
      return;
    }

    setValidationError('');
    onConfirm(password);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Usuń konto"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <p className="text-body-medium text-on-surface">
          Czy na pewno chcesz usunąć swoje konto? Zostaniesz wylogowany, a konto zostanie trwale skasowane po upływie 30 dni.
        </p>

        <Input
          label="Hasło *"
          type="password"
          placeholder="Wprowadź obecne hasło"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (validationError) setValidationError('');
          }}
          errorText={validationError}
          disabled={isDeleting}
          autoFocus
          required
        />

        {errorMessage && (
          <p className="text-body-small text-error">{errorMessage}</p>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="text"
            size="sm"
            onClick={onClose}
            disabled={isDeleting}
          >
            Anuluj
          </Button>
          <Button
            type="submit"
            variant="danger"
            size="sm"
            isLoading={isDeleting}
            disabled={!password}
          >
            Usuń konto
          </Button>
        </div>
      </form>
    </Modal>
  );
};
