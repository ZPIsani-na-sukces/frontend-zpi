import type { MedicalRecordType } from '../../types/medicalRecords.types';

export const RECORD_TYPE_LABELS: Record<MedicalRecordType, string> = {
  testResult: 'Wyniki badań',
  prescription: 'Recepta',
  dischargeSummary: 'Wypis ze szpitala',
  consultation: 'Konsultacja',
  other: 'Inne',
};

export const RECORD_TYPE_OPTIONS: { value: MedicalRecordType; label: string }[] = [
  { value: 'testResult', label: 'Wyniki badań' },
  { value: 'prescription', label: 'Recepta' },
  { value: 'dischargeSummary', label: 'Wypis ze szpitala' },
  { value: 'consultation', label: 'Konsultacja' },
  { value: 'other', label: 'Inne' },
];

export const RECORD_TYPE_FILTER_OPTIONS: { value: MedicalRecordType | ''; label: string }[] = [
  { value: '', label: 'Wszystkie typy' },
  ...RECORD_TYPE_OPTIONS,
];

export const RECORD_SORT_OPTIONS = [
  { value: '-documentDate', label: 'Od najnowszych (data dokumentu)' },
  { value: 'documentDate', label: 'Od najstarszych (data dokumentu)' },
  { value: '-createdAt', label: 'Ostatnio dodane' },
  { value: 'title', label: 'Alfabetycznie po tytule' },
];

export const ALLOWED_FILE_MIME_TYPES: readonly string[] = [
  'application/pdf',
  'image/jpeg',
  'image/png',
];

export const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024;
export const MAX_FILES_COUNT = 10;

export const TYPE_LABELS = RECORD_TYPE_LABELS;
export const TYPE_OPTIONS = RECORD_TYPE_OPTIONS;

