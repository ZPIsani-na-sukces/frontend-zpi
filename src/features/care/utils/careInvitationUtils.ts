import { ApiError } from '../../../api/apiError';

const SIX_DIGIT_CODE_REGEX = /^[0-9]{6}$/;

export const sanitizeInvitationCode = (value: string): string => {
  return value.replace(/\D/g, '').slice(0, 6);
};

export const isValidInvitationCode = (code: string): boolean => {
  return SIX_DIGIT_CODE_REGEX.test(code);
};

export const formatInvitationCodeDisplay = (code: string): string => {
  if (code.length !== 6) return code;
  return `${code.slice(0, 3)} ${code.slice(3, 6)}`;
};

export const formatInvitationDateTime = (isoDate: string): string => {
  return new Date(isoDate).toLocaleString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getRemainingSeconds = (
  expiresAt: string,
  nowMs: number = Date.now()
): number => {
  const diffMs = new Date(expiresAt).getTime() - nowMs;
  return Math.max(0, Math.ceil(diffMs / 1000));
};

export const formatCountdown = (totalSeconds: number): string => {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const getCareInvitationErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  if (error instanceof ApiError) {
    switch (error.code) {
      case 'resourceNotFound':
        return 'Kod zaproszenia jest nieprawidłowy lub wygasł.';
      case 'operationForbidden':
        return 'Nie można użyć własnego kodu ani kodu użytkownika o tej samej roli.';
      case 'relationshipAlreadyExists':
        return 'Masz już aktywne połączenie z tym podopiecznym.';
      case 'invalidState':
        return 'To zaproszenie zostało już wykorzystane.';
      case 'validationFailed':
        return 'Kod zaproszenia musi składać się z dokładnie 6 cyfr.';
      default:
        break;
    }
    if (error.status === 429) {
      return 'Zbyt wiele prób sprawdzenia kodu. Odczekaj chwilę i spróbuj ponownie.';
    }
    if (error.status === 404) {
      return 'Kod zaproszenia jest nieprawidłowy lub wygasł.';
    }
    if (error.status === 403) {
      return 'Nie można użyć własnego kodu ani kodu użytkownika o tej samej roli.';
    }
  }
  return fallback;
};
