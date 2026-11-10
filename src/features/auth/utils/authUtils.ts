import { ApiError } from '../../../api/client';

export const normalizePhoneNumber = (raw: string): string => {
  return raw.trim().replace(/[\s\-()]/g, '');
};

export const isValidPhoneNumber = (phone: string): boolean => {
  return /^\+[1-9]\d{6,14}$/.test(phone);
};

export const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const getAuthErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof ApiError) {
    if (error.code === 'invalidCredentials') {
      return 'Nieprawidłowy identyfikator lub hasło.';
    }
    if (error.code === 'invalidCode') {
      return 'Nieprawidłowy lub wygasły kod weryfikacyjny.';
    }
    if (error.code === 'invalidState') {
      return error.message || 'Konto z podanymi danymi już istnieje.';
    }
    if (error.code === 'phoneVerificationRequired') {
      return 'Wymagana jest weryfikacja numeru telefonu.';
    }
    if (error.code === 'operationForbidden') {
      return 'Dostęp zabroniony. Twoje konto może być zablokowane.';
    }
    if (error.code === 'deliveryUnavailable') {
      return 'Wysyłka wiadomości z kodem jest chwilowo niedostępna. Spróbuj później.';
    }
    if (error.code === 'versionMismatch') {
      return 'Dane konta zostały w międzyczasie zmienione. Odświeżono widok, spróbuj ponownie.';
    }
    if (error.code === 'rateLimitExceeded' || error.status === 429) {
      return 'Zbyt wiele prób. Odczekaj chwilę przed ponownym wykonaniem operacji.';
    }
    if (error.code === 'validationFailed' && error.errors) {
      const messages = Object.values(error.errors).flat();
      if (messages.length > 0) {
        return messages[0];
      }
    }
    if (error.message && error.message !== 'POST /auth/login failed') {
      return error.message;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};

