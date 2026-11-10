import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { LoginFormValues } from '../../../types/auth.types';
import { normalizePhoneNumber } from '../utils/authUtils';
import { Mail, Lock } from 'lucide-react';

interface LoginFormProps {
  onSubmit: (data: LoginFormValues) => void;
  isLoading?: boolean;
  error?: string | null;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit, isLoading, error }) => {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    
    if (!identifier.trim()) {
      errors.identifier = 'Adres e-mail lub numer telefonu jest wymagany';
    }
    if (!password) {
      errors.password = 'Hasło jest wymagane';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});
    const trimmedIdentifier = identifier.trim();
    const normalizedIdentifier = trimmedIdentifier.includes('@')
      ? trimmedIdentifier
      : normalizePhoneNumber(trimmedIdentifier);
    onSubmit({ identifier: normalizedIdentifier, password });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <Input
          label="E-mail lub numer telefonu"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          leftIcon={<Mail className="w-5 h-5" />}
          errorText={validationErrors.identifier}
          placeholder="np. jan@example.com lub +48 123 456 789"
          helperText="Numer telefonu podaj z kodem kraju (np. +48123456789)"
          required
        />
        <div className="flex flex-col gap-1">
          <Input
            type="password"
            label="Hasło"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Lock className="w-5 h-5" />}
            errorText={validationErrors.password}
            placeholder="Wprowadź hasło"
            required
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/forgot-password')}
              className="text-label-medium text-primary hover:text-primary-variant transition-colors"
            >
              Zapomniałeś hasła?
            </button>
          </div>
        </div>
      </div>

      {error && <p className="text-body-medium text-error text-center">{error}</p>}

      <div className="flex flex-col gap-3 mt-2">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Zaloguj się
        </Button>
        <Button 
          type="button" 
          variant="secondary" 
          className="w-full"
          onClick={() => navigate('/register')}
        >
          Załóż konto
        </Button>
      </div>
    </form>
  );
};

