import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Mail, Phone, User, Lock } from 'lucide-react';
import type { RegisterFormValues } from '../../../types/auth.types';
import { isValidEmail, isValidPhoneNumber, normalizePhoneNumber } from '../utils/authUtils';

interface RegisterFormProps {
  onSubmit: (data: RegisterFormValues) => void;
  isLoading?: boolean;
  error?: string | null;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, isLoading, error }) => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!firstName.trim()) {
      errors.firstName = 'Imię jest wymagane';
    }

    if (!lastName.trim()) {
      errors.lastName = 'Nazwisko jest wymagane';
    }

    if (!email.trim()) {
      errors.email = 'Adres e-mail jest wymagany';
    } else if (!isValidEmail(email.trim())) {
      errors.email = 'Wprowadź poprawny adres e-mail';
    }

    const normalizedPhone = normalizePhoneNumber(phoneNumber.trim());
    if (!phoneNumber.trim()) {
      errors.phoneNumber = 'Numer telefonu jest wymagany';
    } else if (!isValidPhoneNumber(normalizedPhone)) {
      errors.phoneNumber = 'Wprowadź poprawny numer telefonu (np. +48123456789)';
    }

    if (!password) {
      errors.password = 'Hasło jest wymagane';
    } else if (password.length < 8) {
      errors.password = 'Hasło musi zawierać co najmniej 8 znaków';
    }

    if (password !== confirmPassword) {
      errors.confirmPassword = 'Hasła nie są identyczne';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    onSubmit({
      role: 'caretaker',
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phoneNumber: normalizedPhone,
      password,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Imię"
            placeholder="Wprowadź imię"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            leftIcon={<User className="w-5 h-5" />}
            errorText={fieldErrors.firstName}
            required
          />
          <Input
            label="Nazwisko"
            placeholder="Wprowadź nazwisko"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            leftIcon={<User className="w-5 h-5" />}
            errorText={fieldErrors.lastName}
            required
          />
        </div>

        <Input
          label="Adres e-mail"
          type="email"
          placeholder="np. jan.kowalski@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="w-5 h-5" />}
          errorText={fieldErrors.email}
          required
        />

        <Input
          label="Numer telefonu"
          type="tel"
          placeholder="np. +48 123 456 789"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          leftIcon={<Phone className="w-5 h-5" />}
          errorText={fieldErrors.phoneNumber}
          helperText="Wymagany format międzynarodowy z prefiksem kraju (np. +48)"
          required
        />

        <Input
          label="Hasło"
          type="password"
          placeholder="Minimum 8 znaków"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock className="w-5 h-5" />}
          errorText={fieldErrors.password}
          required
        />

        <Input
          label="Powtórz hasło"
          type="password"
          placeholder="Powtórz hasło"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          leftIcon={<Lock className="w-5 h-5" />}
          errorText={fieldErrors.confirmPassword}
          required
        />
      </div>

      {error && <p className="text-body-medium text-error text-center">{error}</p>}

      <div className="flex flex-col gap-3 mt-2">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Zarejestruj się
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={() => navigate('/login')}
        >
          Masz już konto? Zaloguj się
        </Button>
      </div>
    </form>
  );
};
