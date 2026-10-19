import type { Instant } from '../../../types/care.types';

const LOCALE = 'pl-PL';

export const formatTime = (value: Instant): string =>
  new Date(value).toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' });

export const formatTimeWithSeconds = (value: Instant): string =>
  new Date(value).toLocaleTimeString(LOCALE);

export const formatShortDateTime = (value: Instant): string =>
  new Date(value).toLocaleString(LOCALE, {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

export const pluralizePl = (count: number, forms: readonly [string, string, string]): string => {
  const [one, few, many] = forms;
  if (count === 1) return one;
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastDigit >= 2 && lastDigit <= 4 && !(lastTwoDigits >= 12 && lastTwoDigits <= 14)) {
    return few;
  }
  return many;
};

