export type UUID = string;
export type Instant = string;
export type LocalDate = string;

export type MedicalRecordType = "testResult" | "prescription" | "dischargeSummary" | "consultation" | "other";

export interface UserSummaryDto {
  userId: UUID;
  firstName: string;
  lastName: string;
  role: "senior" | "caretaker";
}

export interface MedicalFileDto {
  fileId: UUID;
  originalName: string;
  mimeType: "application/pdf" | "image/jpeg" | "image/png";
  sizeBytes: number;
  createdAt: Instant;
}

export interface MedicalRecordDto {
  recordId: UUID;
  seniorId: UUID;
  title: string;
  description: string | null;
  recordType: MedicalRecordType;
  documentDate: LocalDate;
  files: MedicalFileDto[];
  createdBy: UserSummaryDto;
  createdAt: Instant;
  updatedAt: Instant;
  version: number;
}

export interface PageOfMedicalRecordDto {
  items: MedicalRecordDto[];
  nextCursor: string | null;
}

export interface SaveMedicalRecordMetadataRequest {
  title: string;
  description?: string | null;
  recordType: MedicalRecordType;
  documentDate: LocalDate;
}


export interface MedicalRecordFormValues {
  title: string;
  description: string;
  recordType: MedicalRecordType;
  documentDate: LocalDate;
}
