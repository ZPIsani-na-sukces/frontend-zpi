import { uniqueName } from '../support/unique'

export type MedicalRecordTypeLabel =
  | 'Wyniki badań'
  | 'Recepta'
  | 'Wypis ze szpitala'
  | 'Konsultacja'
  | 'Inne'

export type MedicalRecordTypeFilterLabel = 'Wszystkie typy' | MedicalRecordTypeLabel

export type MedicalRecordSortLabel =
  | 'Od najnowszych (data dokumentu)'
  | 'Od najstarszych (data dokumentu)'
  | 'Ostatnio dodane'
  | 'Alfabetycznie po tytule'

export interface MedicalAttachmentPayload {
  name: string
  mimeType: string
  buffer: Buffer
}

export interface MedicalRecordFormData {
  title: string
  recordType: MedicalRecordTypeLabel
  documentDate: string
  description: string
  file?: MedicalAttachmentPayload
}

export interface SeededMedicalRecordsScenario {
  oldestTestResultTitle: string
  middlePrescriptionTitle: string
  newestDischargeTitle: string
}

const today = (): string => new Date().toISOString().split('T')[0]

export const buildMedicalPdfAttachment = (
  fileName = `${uniqueName('wynik-badania').replace(/\s+/g, '-')}.pdf`,
): MedicalAttachmentPayload => ({
  name: fileName,
  mimeType: 'application/pdf',
  buffer: Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF'),
})

export const buildMedicalRecord = (
  overrides: Partial<MedicalRecordFormData> = {},
): MedicalRecordFormData => ({
  title: uniqueName('E2E Dokument'),
  recordType: 'Wyniki badań',
  documentDate: today(),
  description: 'Opis dokumentu utworzonego w teście E2E',
  ...overrides,
})

export const buildSeededMedicalRecordsScenario = (
  overrides: Partial<SeededMedicalRecordsScenario> = {},
): SeededMedicalRecordsScenario => ({
  oldestTestResultTitle: 'Badanie morfologii krwi',
  middlePrescriptionTitle: 'Recepta kardiologiczna',
  newestDischargeTitle: 'Wypis ze szpitala wojewódzkiego',
  ...overrides,
})
