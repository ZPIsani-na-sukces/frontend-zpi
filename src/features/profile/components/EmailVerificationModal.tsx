import React, { useState, useEffect } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export interface EmailVerificationModalProps {
  isOpen: boolean;
  email: string | null;
  resendAfter?: string;
  isConfirming: boolean;
  isResending: boolean;
  errorMessage?: string | null;
  onClose: () => void;
  onConfirm: (code: string) => void;
  onResend: () => void;
}

const getRemainingSeconds = (timestamp?: string): number => {
  if (!timestamp) return 0;
  const target = new Date(timestamp).getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((target - now) / 1000));
};

export const EmailVerificationModal: React.FC<EmailVerificationModalProps> = ({
  isOpen,
  email,
  resendAfter,
  isConfirming,
  isResending,
  errorMessage,
  onClose,
  onConfirm,
  onResend,
}) => {
  const [code, setCode] = useState('');
  const [validationError, setValidationError] = useState('');
  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    getRemainingSeconds(resendAfter)
  );

  useEffect(() => {
    if (!resendAfter) return;

    const interval = setInterval(() => {
      const remaining = getRemainingSeconds(resendAfter);
      setSecondsRemaining(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [resendAfter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();

    if (!trimmed) {
      setValidationError('Wprowadź kod weryfikacyjny');
      return;
    }

    setValidationError('');
    onConfirm(trimmed);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      title="Weryfikacja adresu e-mail"
      description={email ? `Kod został wysłany na adres ${email}.` : undefined}
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Kod weryfikacyjny z wiadomości e-mail"
          placeholder="Wklej kod weryfikacyjny"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (validationError) setValidationError('');
          }}
          maxLength={256}
          errorText={validationError}
          autoFocus
          required
        />

        {errorMessage && (
          <p className="text-body-small text-error">{errorMessage}</p>
        )}

        <div className="flex items-center justify-between gap-3 pt-2">
          <Button
            type="button"
            variant="text"
            size="sm"
            onClick={onResend}
            disabled={secondsRemaining > 0 || isResending}
          >
            {secondsRemaining > 0
              ? `Wyślij ponownie (${secondsRemaining} s)`
              : 'Wyślij kod ponownie'}
          </Button>

          <div className="flex items-center gap-2">
            <Button type="button" variant="text" size="sm" onClick={onClose}>
              Anuluj
            </Button>
            <Button type="submit" size="sm" isLoading={isConfirming}>
              Potwierdź
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};
