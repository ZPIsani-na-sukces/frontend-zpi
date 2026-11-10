import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { ChangePasswordRequest } from '../../../types/auth.types';

export interface ProfilePasswordCardProps {
  isChanging: boolean;
  errorMessage?: string | null;
  onChangePassword: (data: ChangePasswordRequest) => void;
}

interface PasswordFormErrors {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export const ProfilePasswordCard: React.FC<ProfilePasswordCardProps> = ({
  isChanging,
  errorMessage,
  onChangePassword,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<PasswordFormErrors>({});

  const validate = (): boolean => {
    const nextErrors: PasswordFormErrors = {};

    if (!currentPassword) {
      nextErrors.currentPassword = 'Podaj obecne hasło';
    }

    if (!newPassword) {
      nextErrors.newPassword = 'Podaj nowe hasło';
    } else if (newPassword.length < 8) {
      nextErrors.newPassword = 'Nowe hasło musi mieć co najmniej 8 znaków';
    } else if (newPassword.length > 128) {
      nextErrors.newPassword = 'Nowe hasło może mieć maksymalnie 128 znaków';
    } else if (newPassword === currentPassword) {
      nextErrors.newPassword = 'Nowe hasło musi różnić się od obecnego';
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Potwierdź nowe hasło';
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = 'Hasła nie są identyczne';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onChangePassword({
      currentPassword,
      newPassword,
    });
  };

  return (
    <Card className="shadow-xs sm:shadow-sm">
      <CardHeader>
        <CardTitle className="text-title-medium sm:text-title-large">
          Zmiana hasła
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Obecne hasło *"
            type="password"
            value={currentPassword}
            onChange={(e) => {
              setCurrentPassword(e.target.value);
              if (errors.currentPassword) {
                setErrors((prev) => ({ ...prev, currentPassword: undefined }));
              }
            }}
            errorText={errors.currentPassword}
            disabled={isChanging}
            autoComplete="current-password"
            required
          />

          <Input
            label="Nowe hasło *"
            type="password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(e.target.value);
              if (errors.newPassword) {
                setErrors((prev) => ({ ...prev, newPassword: undefined }));
              }
            }}
            maxLength={128}
            helperText="Co najmniej 8 znaków."
            errorText={errors.newPassword}
            disabled={isChanging}
            autoComplete="new-password"
            required
          />

          <Input
            label="Powtórz nowe hasło *"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            maxLength={128}
            errorText={errors.confirmPassword}
            disabled={isChanging}
            autoComplete="new-password"
            required
          />

          {errorMessage && (
            <p className="text-body-small text-error">{errorMessage}</p>
          )}

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              isLoading={isChanging}
              disabled={!currentPassword || !newPassword || !confirmPassword}
              className="w-full sm:w-auto"
            >
              Zmień hasło
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
