import React, { useState, useEffect } from 'react';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { ShieldCheck, RotateCw } from 'lucide-react';

interface PhoneVerificationFormProps {
  challengeId: string;
  resendAfter?: string;
  phoneNumber?: string;
  onSubmit: (code: string) => void;
  onResend: () => void;
  onCancel?: () => void;
  isLoading?: boolean;
  isResending?: boolean;
  error?: string | null;
}

const getRemainingSeconds = (timestamp?: string): number => {
  if (!timestamp) return 0;
  const target = new Date(timestamp).getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((target - now) / 1000));
};

export const PhoneVerificationForm: React.FC<PhoneVerificationFormProps> = ({
  resendAfter,
  phoneNumber,
  onSubmit,
  onResend,
  onCancel,
  isLoading = false,
  isResending = false,
  error,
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

    if (!/^\d{6}$/.test(trimmed)) {
      setValidationError('Kod weryfikacyjny składa się z 6 cyfr');
      return;
    }

    setValidationError('');
    onSubmit(trimmed);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(value);
    if (validationError) {
      setValidationError('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col items-center text-center gap-2">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-1">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <p className="text-body-medium text-on-surface/80">
          Wprowadź 6-cyfrowy kod autoryzacyjny wysłany wiadomością SMS
          {phoneNumber ? ` na numer ${phoneNumber}` : ''}.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Input
          label="Kod weryfikacyjny SMS"
          placeholder="000000"
          value={code}
          onChange={handleCodeChange}
          maxLength={6}
          errorText={validationError}
          className="text-center tracking-widest text-heading-h3 font-bold"
          autoFocus
          required
        />
      </div>

      {error && <p className="text-body-medium text-error text-center">{error}</p>}

      <div className="flex flex-col gap-3">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Zatwierdź kod
        </Button>

        <div className="flex items-center justify-between gap-2 pt-2">
          <Button
            type="button"
            variant="text"
            size="sm"
            onClick={onResend}
            disabled={secondsRemaining > 0 || isResending}
            leftIcon={<RotateCw className={`w-4 h-4 ${isResending ? 'animate-spin' : ''}`} />}
          >
            {secondsRemaining > 0
              ? `Wyślij ponownie za ${secondsRemaining} s`
              : 'Wyślij kod ponownie'}
          </Button>

          {onCancel && (
            <Button type="button" variant="text" size="sm" onClick={onCancel}>
              Anuluj
            </Button>
          )}
        </div>
      </div>
    </form>
  );
};
