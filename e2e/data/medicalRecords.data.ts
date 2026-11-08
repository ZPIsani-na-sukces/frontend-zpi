import { uniqueName } from '../support/unique'

export type MedicalRecordTypeLabel = 'Wyniki badań' | 'Recepta' | 'Wypis ze szpitala' | 'Konsultacja' | 'Inne'

export interface MedicalRecordFormData {
  title: string
  recordType: MedicalRecordTypeLabel
  documentDate: string
  description: string
}

const today = (): string => new Date().toISOString().split('T')[0]

export const buildMedicalRecord = (overrides: Partial<MedicalRecordFormData> = {}): MedicalRecordFormData => ({
  title: uniqueName('E2E Dokument'),
  recordType: 'Wyniki badań',
  documentDate: today(),
  description: 'Opis dokumentu utworzonego w teście E2E',
  ...overrides,
})
