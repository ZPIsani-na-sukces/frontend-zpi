import { env } from '../config/env';
import { medicalRecordsApi } from '../api/medicalRecords.api';
import { medicalRecordsMockService } from '../mocks/services/medicalRecords.mock';
import type { 
  PageOfMedicalRecordDto, 
  MedicalRecordDto, 
  SaveMedicalRecordMetadataRequest,
  MedicalRecordType
} from '../types/medicalRecords.types';

export const medicalRecordsService = {
  getMedicalRecords: (
    seniorId: string, 
    search?: string, 
    recordType?: MedicalRecordType,
    documentDateFrom?: string,
    documentDateTo?: string,
    sort?: string,
    cursor?: string, 
    limit?: number
  ): Promise<PageOfMedicalRecordDto> => {
    return env.USE_MOCKS 
      ? medicalRecordsMockService.getMedicalRecords(seniorId, search, recordType, documentDateFrom, documentDateTo, sort, cursor, limit)
      : medicalRecordsApi.getMedicalRecords(seniorId, search, recordType, documentDateFrom, documentDateTo, sort, cursor, limit);
  },

  getMedicalRecord: (seniorId: string, recordId: string): Promise<MedicalRecordDto> => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.getMedicalRecord(seniorId, recordId)
      : medicalRecordsApi.getMedicalRecord(seniorId, recordId);
  },

  createMedicalRecord: (
    seniorId: string, 
    metadata: SaveMedicalRecordMetadataRequest, 
    files: File[]
  ): Promise<MedicalRecordDto> => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.createMedicalRecord(seniorId, metadata, files)
      : medicalRecordsApi.createMedicalRecord(seniorId, metadata, files);
  },
  updateMedicalRecord: (
    seniorId: string,
    recordId: string,
    metadata: SaveMedicalRecordMetadataRequest,
    etag?: string
  ): Promise<MedicalRecordDto> => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.updateMedicalRecord(seniorId, recordId, metadata, etag)
      : medicalRecordsApi.updateMedicalRecord(seniorId, recordId, metadata, etag);
  },

  deleteMedicalRecord: (seniorId: string, recordId: string): Promise<void> => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.deleteMedicalRecord(seniorId, recordId)
      : medicalRecordsApi.deleteMedicalRecord(seniorId, recordId);
  },

  addMedicalFile: (seniorId: string, recordId: string, file: File) => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.addMedicalFile(seniorId, recordId, file)
      : medicalRecordsApi.addMedicalFile(seniorId, recordId, file);
  },

  deleteMedicalFile: (seniorId: string, recordId: string, fileId: string) => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.deleteMedicalFile(seniorId, recordId, fileId)
      : medicalRecordsApi.deleteMedicalFile(seniorId, recordId, fileId);
  },
  
  getFileContentUrl: (seniorId: string, recordId: string, fileId: string): string => {
    return env.USE_MOCKS
      ? medicalRecordsMockService.getFileContentUrl(seniorId, recordId, fileId)
      : medicalRecordsApi.getFileContentUrl(seniorId, recordId, fileId);
  }
};
