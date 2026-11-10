import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import {
  normalizePhoneNumber,
  isValidPhoneNumber,
  isValidEmail,
} from '../../auth/utils/authUtils';
import type { AccountDto } from '../../../types/auth.types';

export interface PersonalDataFormValues {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
}

export interface ProfilePersonalDataCardProps {
  account: AccountDto;
  phoneVerified: boolean;
  emailVerified: boolean;
  isSaving: boolean;
  isStartingEmailVerification: boolean;
  errorMessage?: string | null;
  emailErrorMessage?: string | null;
  onSave: (data: PersonalDataFormValues) => void;
  onStartEmailVerification: () => void;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
}

export const ProfilePersonalDataCard: React.FC<ProfilePersonalDataCardProps> = ({
  account,
  phoneVerified,
  emailVerified,
  isSaving,
  isStartingEmailVerification,
  errorMessage,
  emailErrorMessage,
  onSave,
  onStartEmailVerification,
}) => {
  const [firstName, setFirstName] = useState(account.firstName);
  const [lastName, setLastName] = useState(account.lastName);
  const [phoneNumber, setPhoneNumber] = useState(account.phoneNumber);
  const [email, setEmail] = useState(account.email ?? '');
  const [errors, setErrors] = useState<FormErrors>({});

  const normalizedPhone = normalizePhoneNumber(phoneNumber);
  const trimmedEmail = email.trim();

  const isDirty =
    firstName.trim() !== account.firstName ||
    lastName.trim() !== account.lastName ||
    normalizedPhone !== account.phoneNumber ||
    trimmedEmail !== (account.email ?? '');

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();

    if (!trimmedFirst) {
      nextErrors.firstName = 'Imię jest wymagane';
    } else if (trimmedFirst.length > 100) {
      nextErrors.firstName = 'Imię może mieć maksymalnie 100 znaków';
    }

    if (!trimmedLast) {
      nextErrors.lastName = 'Nazwisko jest wymagane';
    } else if (trimmedLast.length > 100) {
      nextErrors.lastName = 'Nazwisko może mieć maksymalnie 100 znaków';
    }

    if (!phoneNumber.trim()) {
      nextErrors.phoneNumber = 'Numer telefonu jest wymagany';
    } else if (!isValidPhoneNumber(normalizedPhone)) {
      nextErrors.phoneNumber = 'Podaj numer telefonu z kodem kraju (np. +48123456789)';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Adres e-mail jest wymagany';
    } else if (!isValidEmail(trimmedEmail) || trimmedEmail.length > 254) {
      nextErrors.email = 'Podaj poprawny adres e-mail';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phoneNumber: normalizedPhone,
      email: trimmedEmail,
    });
  };

  return (
    <Card className="shadow-xs sm:shadow-sm">
      <CardHeader>
        <CardTitle className="text-title-medium sm:text-title-large">
          Dane osobowe
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Imię"
              value={firstName}
              onChange={(e) => {
                setFirstName(e.target.value);
                if (errors.firstName) {
                  setErrors((prev) => ({ ...prev, firstName: undefined }));
                }
              }}
              maxLength={100}
              errorText={errors.firstName}
              disabled={isSaving}
              required
            />

            <Input
              label="Nazwisko"
              value={lastName}
              onChange={(e) => {
                setLastName(e.target.value);
                if (errors.lastName) {
                  setErrors((prev) => ({ ...prev, lastName: undefined }));
                }
              }}
              maxLength={100}
              errorText={errors.lastName}
              disabled={isSaving}
              required
            />
          </div>

          <Input
            label="Numer telefonu"
            type="tel"
            placeholder="np. +48 123 456 789"
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              if (errors.phoneNumber) {
                setErrors((prev) => ({ ...prev, phoneNumber: undefined }));
              }
            }}
            helperText={`Wymagany format z kodem kraju (np. +48123456789) · Status: ${
              phoneVerified ? 'zweryfikowany' : 'niezweryfikowany'
            }`}
            errorText={errors.phoneNumber}
            disabled={isSaving}
            required
          />

          <div className="space-y-2">
            <Input
              label="Adres e-mail"
              type="email"
              placeholder="jan.kowalski@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              maxLength={254}
              helperText={
                account.email
                  ? emailVerified
                    ? 'Status: zweryfikowany'
                    : 'Status: niezweryfikowany'
                  : undefined
              }
              errorText={errors.email}
              disabled={isSaving}
              required
            />

            {account.email && !emailVerified && trimmedEmail === account.email && (
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={onStartEmailVerification}
                  isLoading={isStartingEmailVerification}
                >
                  Zweryfikuj e-mail
                </Button>
              </div>
            )}
          </div>

          {emailErrorMessage && (
            <p className="text-body-small text-error">{emailErrorMessage}</p>
          )}

          {errorMessage && (
            <p className="text-body-small text-error">{errorMessage}</p>
          )}

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              isLoading={isSaving}
              disabled={!isDirty}
              className="w-full sm:w-auto"
            >
              Zapisz zmiany
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
