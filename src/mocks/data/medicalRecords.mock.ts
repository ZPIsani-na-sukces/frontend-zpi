import type { MedicalRecordDto } from '../../types/medicalRecords.types';

const MOCK_MEDICAL_RECORDS_INITIAL: MedicalRecordDto[] = [
  {
    recordId: 'rec-1',
    seniorId: 'sen-1',
    title: 'Wyniki badania krwi',
    description: 'Rutynowe badanie krwi z 15 września.',
    recordType: 'testResult',
    documentDate: '2026-09-15',
    files: [
      {
        fileId: 'file-1',
        originalName: 'wyniki_krew.pdf',
        mimeType: 'application/pdf',
        sizeBytes: 154200,
        createdAt: '2026-09-16T10:00:00Z',
      }
    ],
    createdBy: {
      userId: '2',
      firstName: 'Kamil',
      lastName: 'Opiekun',
      role: 'caretaker'
    },
    createdAt: '2026-09-16T10:00:00Z',
    updatedAt: '2026-09-16T10:00:00Z',
    version: 1
  },
  {
    recordId: 'rec-2',
    seniorId: 'sen-1',
    title: 'Recepta na lek X',
    description: 'Nowa recepta od kardiologa.',
    recordType: 'prescription',
    documentDate: '2026-09-20',
    files: [
      {
        fileId: 'file-2',
        originalName: 'recepta.jpg',
        mimeType: 'image/jpeg',
        sizeBytes: 245000,
        createdAt: '2026-09-20T11:00:00Z',
      }
    ],
    createdBy: {
      userId: '2',
      firstName: 'Kamil',
      lastName: 'Opiekun',
      role: 'caretaker'
    },
    createdAt: '2026-09-20T11:00:00Z',
    updatedAt: '2026-09-20T11:00:00Z',
    version: 1
  }
];

const generatedRecords: MedicalRecordDto[] = Array.from({ length: 25 }).map((_, index) => ({
  recordId: `rec-gen-${index}`,
  seniorId: 'sen-1',
  title: `Dodatkowy wpis medyczny ${index + 1}`,
  description: `To jest automatycznie wygenerowany wpis numer ${index + 1}, aby móc przetestować paginację.`,
  recordType: index % 3 === 0 ? 'testResult' : (index % 3 === 1 ? 'prescription' : 'other'),
  documentDate: '2026-10-01',
  files: [],
  createdBy: {
    userId: '2',
    firstName: 'Kamil',
    lastName: 'Opiekun',
    role: 'caretaker'
  },
  createdAt: '2026-10-01T10:00:00Z',
  updatedAt: '2026-10-01T10:00:00Z',
  version: 1
}));

export const MOCK_MEDICAL_RECORDS: MedicalRecordDto[] = [...MOCK_MEDICAL_RECORDS_INITIAL, ...generatedRecords];
