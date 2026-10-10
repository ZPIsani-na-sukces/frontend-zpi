import React, { useState, useEffect } from 'react';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Lock, KeyRound, RotateCw } from 'lucide-react';

interface ForgotPasswordResetFormProps {
  channel: 'sms' | 'email';
  resendAfter?: string;
  onSubmit: (data: { code: string; newPassword: string }) => void;
  onResend: () => void;
  onBack: () => void;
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

export const ForgotPasswordResetForm: React.FC<ForgotPasswordResetFormProps> = ({
  channel,
  resendAfter,
  onSubmit,
  onResend,
  onBack,
  isLoading = false,
  isResending = false,
  error,
}) => {
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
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
    const errors: Record<string, string> = {};

    const trimmedCode = code.trim();
    if (!trimmedCode) {
      errors.code = 'Kod weryfikacyjny jest wymagany';
    }

    if (!newPassword) {
      errors.newPassword = 'Nowe hasło jest wymagane';
    } else if (newPassword.length < 8) {
      errors.newPassword = 'Hasło musi zawierać co najmniej 8 znaków';
    }

    if (newPassword !== confirmPassword) {
      errors.confirmPassword = 'Hasła nie są identyczne';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    onSubmit({ code: trimmedCode, newPassword });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <Input
          label={channel === 'sms' ? 'Kod weryfikacyjny SMS' : 'Kod weryfikacyjny z e-mail'}
          placeholder={channel === 'sms' ? '000000' : 'Wklej kod weryfikacyjny'}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            if (fieldErrors.code) {
              setFieldErrors((prev) => ({ ...prev, code: '' }));
            }
          }}
          leftIcon={<KeyRound className="w-5 h-5" />}
          errorText={fieldErrors.code}
          autoFocus
          required
        />

        <Input
          label="Nowe hasło"
          type="password"
          placeholder="Minimum 8 znaków"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            if (fieldErrors.newPassword) {
              setFieldErrors((prev) => ({ ...prev, newPassword: '' }));
            }
          }}
          leftIcon={<Lock className="w-5 h-5" />}
          errorText={fieldErrors.newPassword}
          required
        />

        <Input
          label="Powtórz nowe hasło"
          type="password"
          placeholder="Powtórz nowe hasło"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (fieldErrors.confirmPassword) {
              setFieldErrors((prev) => ({ ...prev, confirmPassword: '' }));
            }
          }}
          leftIcon={<Lock className="w-5 h-5" />}
          errorText={fieldErrors.confirmPassword}
          required
        />
      </div>

      {error && <p className="text-body-medium text-error text-center">{error}</p>}

      <div className="flex flex-col gap-3">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Zatwierdź nowe hasło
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

          <Button type="button" variant="text" size="sm" onClick={onBack}>
            Zmień odbiorcę
          </Button>
        </div>
      </div>
    </form>
  );
};
