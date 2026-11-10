import React, { useState, useEffect } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';

export interface PhoneVerificationModalProps {
  isOpen: boolean;
  phoneNumber: string | null;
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

export const PhoneVerificationModal: React.FC<PhoneVerificationModalProps> = ({
  isOpen,
  phoneNumber,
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
      setValidationError('Wprowadź kod SMS');
      return;
    }

    if (!/^\d{6}$/.test(trimmed)) {
      setValidationError('Kod SMS składa się z 6 cyfr');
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
      title="Potwierdź zmianę numeru telefonu"
      description={
        phoneNumber
          ? `Wysłaliśmy 6-cyfrowy kod SMS na nowy numer ${phoneNumber}.`
          : undefined
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Kod weryfikacyjny SMS (6 cyfr)"
          placeholder="000000"
          value={code}
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 6);
            setCode(digitsOnly);
            if (validationError) setValidationError('');
          }}
          maxLength={6}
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
