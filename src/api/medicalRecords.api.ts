import { apiClient } from './client';
import { env } from '../config/env';
import type { 
  PageOfMedicalRecordDto, 
  MedicalRecordDto, 
  MedicalFileDto,
  SaveMedicalRecordMetadataRequest,
  MedicalRecordType
} from '../types/medicalRecords.types';

export const medicalRecordsApi = {
  getMedicalRecords: (
    seniorId: string, 
    search?: string, 
    recordType?: MedicalRecordType,
    documentDateFrom?: string,
    documentDateTo?: string,
    sort?: string,
    cursor?: string, 
    limit?: number
  ) => {
    return apiClient.get<PageOfMedicalRecordDto>(`/seniors/${seniorId}/medical-records`, {
      search,
      recordType,
      documentDateFrom,
      documentDateTo,
      sort,
      cursor,
      limit
    });
  },

  getMedicalRecord: (seniorId: string, recordId: string) => {
    return apiClient.get<MedicalRecordDto>(`/seniors/${seniorId}/medical-records/${recordId}`);
  },

  createMedicalRecord: (
    seniorId: string, 
    metadata: SaveMedicalRecordMetadataRequest, 
    files: File[]
  ) => {
    const formData = new FormData();
    formData.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
    files.forEach((file) => {
      formData.append('files', file);
    });
    return apiClient.post<MedicalRecordDto>(`/seniors/${seniorId}/medical-records`, formData);
  },
  
  updateMedicalRecord: (
    seniorId: string,
    recordId: string,
    metadata: SaveMedicalRecordMetadataRequest,
    etag?: string
  ) => {
    return apiClient.put<MedicalRecordDto>(
      `/seniors/${seniorId}/medical-records/${recordId}`,
      metadata,
      etag ? { headers: { 'If-Match': etag } } : undefined,
    );
  },

  deleteMedicalRecord: (seniorId: string, recordId: string) => {
    return apiClient.delete(`/seniors/${seniorId}/medical-records/${recordId}`);
  },

  addMedicalFile: (seniorId: string, recordId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post<MedicalFileDto>(
      `/seniors/${seniorId}/medical-records/${recordId}/files`,
      formData
    );
  },

  deleteMedicalFile: (seniorId: string, recordId: string, fileId: string) => {
    return apiClient.delete(`/seniors/${seniorId}/medical-records/${recordId}/files/${fileId}`);
  },

  getFileContentUrl: (seniorId: string, recordId: string, fileId: string) => {
    return `${env.API_URL}/seniors/${seniorId}/medical-records/${recordId}/files/${fileId}/content`;
  },
};
