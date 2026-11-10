import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Mail, Phone, MessageSquare } from 'lucide-react';
import { isValidEmail, isValidPhoneNumber, normalizePhoneNumber } from '../utils/authUtils';

interface ForgotPasswordRequestFormProps {
  onSubmit: (data: { channel: 'sms' | 'email'; identifier: string }) => void;
  isLoading?: boolean;
  error?: string | null;
}

export const ForgotPasswordRequestForm: React.FC<ForgotPasswordRequestFormProps> = ({
  onSubmit,
  isLoading = false,
  error,
}) => {
  const navigate = useNavigate();
  const [channel, setChannel] = useState<'sms' | 'email'>('sms');
  const [identifier, setIdentifier] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = identifier.trim();

    if (!trimmed) {
      setValidationError(
        channel === 'sms'
          ? 'Numer telefonu jest wymagany'
          : 'Adres e-mail jest wymagany'
      );
      return;
    }

    if (channel === 'sms') {
      const normalized = normalizePhoneNumber(trimmed);
      if (!isValidPhoneNumber(normalized)) {
        setValidationError('Podaj numer telefonu z kodem kraju (np. +48123456789)');
        return;
      }
      setValidationError('');
      onSubmit({ channel: 'sms', identifier: normalized });
    } else {
      if (!isValidEmail(trimmed)) {
        setValidationError('Wprowadź poprawny adres e-mail');
        return;
      }
      setValidationError('');
      onSubmit({ channel: 'email', identifier: trimmed });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex rounded-xl bg-background p-1 border border-input-border-subtle">
        <button
          type="button"
          onClick={() => {
            setChannel('sms');
            setValidationError('');
          }}
          className={`flex-1 py-2.5 text-label-medium rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
            channel === 'sms'
              ? 'bg-surface text-primary shadow-xs font-bold'
              : 'text-on-surface/70 hover:text-on-surface'
          }`}
        >
          <Phone className="w-4 h-4" />
          SMS (Telefon)
        </button>
        <button
          type="button"
          onClick={() => {
            setChannel('email');
            setValidationError('');
          }}
          className={`flex-1 py-2.5 text-label-medium rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
            channel === 'email'
              ? 'bg-surface text-primary shadow-xs font-bold'
              : 'text-on-surface/70 hover:text-on-surface'
          }`}
        >
          <Mail className="w-4 h-4" />
          E-mail
        </button>
      </div>

      <div className="flex flex-col gap-4">
        {channel === 'sms' ? (
          <Input
            label="Numer telefonu"
            type="tel"
            placeholder="np. +48 123 456 789"
            helperText="Wymagany format z kodem kraju (np. +48123456789). Wyślemy kod SMS."
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (validationError) setValidationError('');
            }}
            leftIcon={<MessageSquare className="w-5 h-5" />}
            errorText={validationError}
            required
          />
        ) : (
          <Input
            label="Adres e-mail"
            type="email"
            placeholder="np. jan.kowalski@example.com"
            helperText="Wyślemy kod weryfikacyjny na Twój adres e-mail"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (validationError) setValidationError('');
            }}
            leftIcon={<Mail className="w-5 h-5" />}
            errorText={validationError}
            required
          />
        )}
      </div>

      {error && <p className="text-body-medium text-error text-center">{error}</p>}

      <div className="flex flex-col gap-3 mt-2">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Wyślij kod weryfikacyjny
        </Button>
        <Button
          type="button"
          variant="text"
          className="w-full"
          onClick={() => navigate('/login')}
        >
          Powrót do logowania
        </Button>
      </div>
    </form>
  );
};

