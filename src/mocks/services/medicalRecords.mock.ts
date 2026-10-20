import { MOCK_MEDICAL_RECORDS } from '../data/medicalRecords.mock';
import type { 
  PageOfMedicalRecordDto, 
  MedicalRecordDto, 
  MedicalFileDto,
  SaveMedicalRecordMetadataRequest,
  MedicalRecordType
} from '../../types/medicalRecords.types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const medicalRecordsMockService = {
  getMedicalRecords: async (
    seniorId: string, 
    search?: string, 
    recordType?: MedicalRecordType,
    documentDateFrom?: string,
    documentDateTo?: string,
    sort?: string,
    _cursor?: string, 
    limit: number = 20
  ): Promise<PageOfMedicalRecordDto> => {
    await delay(500);
    
    let items = MOCK_MEDICAL_RECORDS.filter(r => r.seniorId === seniorId);
    
    if (search) {
      const s = search.toLowerCase();
      items = items.filter(r => r.title.toLowerCase().includes(s) || (r.description && r.description.toLowerCase().includes(s)));
    }
    
    if (recordType) {
      items = items.filter(r => r.recordType === recordType);
    }
    
    if (documentDateFrom) {
      items = items.filter(r => r.documentDate >= documentDateFrom);
    }
    
    if (documentDateTo) {
      items = items.filter(r => r.documentDate <= documentDateTo);
    }

    if (sort === '-documentDate') {
      items.sort((a, b) => b.documentDate.localeCompare(a.documentDate));
    } else if (sort === 'documentDate') {
      items.sort((a, b) => a.documentDate.localeCompare(b.documentDate));
    } else if (sort === '-createdAt') {
      items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    } else if (sort === 'title') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      items.sort((a, b) => b.documentDate.localeCompare(a.documentDate));
    }

    const startIndex = _cursor ? parseInt(_cursor.replace('mock-cursor-', ''), 10) : 0;
    const paginatedItems = items.slice(startIndex, startIndex + limit);
    const nextCursor = startIndex + limit < items.length ? `mock-cursor-${startIndex + limit}` : null;

    return {
      items: paginatedItems,
      nextCursor
    };
  },

  getMedicalRecord: async (seniorId: string, recordId: string): Promise<MedicalRecordDto> => {
    await delay(300);
    const record = MOCK_MEDICAL_RECORDS.find(r => r.recordId === recordId && r.seniorId === seniorId);
    if (!record) throw new Error('Not found');
    return record;
  },

  createMedicalRecord: async (
    seniorId: string, 
    metadata: SaveMedicalRecordMetadataRequest, 
    files: File[]
  ): Promise<MedicalRecordDto> => {
    await delay(1000);
    const newRecord: MedicalRecordDto = {
      recordId: `rec-${Date.now()}`,
      seniorId,
      title: metadata.title,
      description: metadata.description || null,
      recordType: metadata.recordType,
      documentDate: metadata.documentDate,
      files: files.map((f, i): MedicalFileDto => ({
        fileId: `file-${Date.now()}-${i}`,
        originalName: f.name,
        mimeType: f.type as MedicalFileDto['mimeType'],
        sizeBytes: f.size,
        createdAt: new Date().toISOString()
      })),
      createdBy: {
        userId: '2',
        firstName: 'Kamil',
        lastName: 'Opiekun',
        role: 'caretaker'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1
    };
    
    MOCK_MEDICAL_RECORDS.unshift(newRecord);
    return newRecord;
  },
  
  updateMedicalRecord: async (
    seniorId: string,
    recordId: string,
    metadata: SaveMedicalRecordMetadataRequest,
    _etag?: string | number
  ): Promise<MedicalRecordDto> => {
    await delay(500);
    const index = MOCK_MEDICAL_RECORDS.findIndex(r => r.recordId === recordId && r.seniorId === seniorId);
    if (index === -1) throw new Error('Not found');
    
    const record = MOCK_MEDICAL_RECORDS[index];
    const updatedRecord: MedicalRecordDto = {
      ...record,
      title: metadata.title,
      description: metadata.description || null,
      recordType: metadata.recordType,
      documentDate: metadata.documentDate,
      updatedAt: new Date().toISOString(),
      version: record.version + 1
    };
    
    MOCK_MEDICAL_RECORDS[index] = updatedRecord;
    return updatedRecord;
  },

  deleteMedicalRecord: async (seniorId: string, recordId: string, _etag?: string | number): Promise<void> => {
    await delay(500);
    const index = MOCK_MEDICAL_RECORDS.findIndex(r => r.recordId === recordId && r.seniorId === seniorId);
    if (index === -1) throw new Error('Not found');
    
    MOCK_MEDICAL_RECORDS.splice(index, 1);
  },

  addMedicalFile: async (seniorId: string, recordId: string, file: File, _etag?: string | number): Promise<MedicalFileDto> => {
    await delay(1000);
    const record = MOCK_MEDICAL_RECORDS.find(r => r.recordId === recordId && r.seniorId === seniorId);
    if (!record) throw new Error('Not found');
    
    const newFile: MedicalFileDto = {
      fileId: `file-${Date.now()}`,
      originalName: file.name,
      mimeType: file.type as MedicalFileDto['mimeType'],
      sizeBytes: file.size,
      createdAt: new Date().toISOString()
    };
    record.files.push(newFile);
    record.version += 1;
    record.updatedAt = new Date().toISOString();
    return newFile;
  },

  deleteMedicalFile: async (seniorId: string, recordId: string, fileId: string, _etag?: string | number): Promise<void> => {
    await delay(500);
    const record = MOCK_MEDICAL_RECORDS.find(r => r.recordId === recordId && r.seniorId === seniorId);
    if (!record) throw new Error('Not found');
    
    if (record.files.length <= 1) {
      throw new Error('Cannot delete the last file of the record.');
    }
    
    const initialLen = record.files.length;
    record.files = record.files.filter(f => f.fileId !== fileId);
    
    if (record.files.length === initialLen) {
      throw new Error('File not found');
    }

    record.version += 1;
    record.updatedAt = new Date().toISOString();
  },

  getFileContent: async (
    _seniorId: string,
    _recordId: string,
    _fileId: string,
    _disposition: 'inline' | 'attachment' = 'attachment'
  ): Promise<Blob> => {
    await delay(300);
    return new Blob(['Mock medical file content'], { type: 'application/pdf' });
  },
  
  getFileContentUrl: (_seniorId: string, _recordId: string, _fileId: string) => {
    return '#';
  },
};
