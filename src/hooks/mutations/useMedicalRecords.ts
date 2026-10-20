import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { medicalRecordsService } from '../../services/medicalRecords.service';
import { medicalRecordsKeys } from '../queries/useMedicalRecords';
import type { SaveMedicalRecordMetadataRequest } from '../../types/medicalRecords.types';

export function useCreateMedicalRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ 
      seniorId, 
      metadata, 
      files 
    }: { 
      seniorId: string; 
      metadata: SaveMedicalRecordMetadataRequest; 
      files: File[];
    }) => medicalRecordsService.createMedicalRecord(seniorId, metadata, files),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.lists(variables.seniorId) });
      toast.success('Dokument medyczny został dodany');
    },
    onError: () => {
      toast.error('Nie udało się dodać dokumentu medycznego');
    },
  });
}

export function useUpdateMedicalRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ 
      seniorId,
      recordId,
      metadata,
      etag
    }: { 
      seniorId: string;
      recordId: string;
      metadata: SaveMedicalRecordMetadataRequest;
      etag: string | number;
    }) => medicalRecordsService.updateMedicalRecord(seniorId, recordId, metadata, etag),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.lists(variables.seniorId) });
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.detail(variables.seniorId, variables.recordId) });
      toast.success('Dokument medyczny został zaktualizowany');
    },
    onError: () => {
      toast.error('Nie udało się zaktualizować dokumentu medycznego');
    },
  });
}

export function useDeleteMedicalRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ 
      seniorId, 
      recordId,
      etag
    }: { 
      seniorId: string; 
      recordId: string;
      etag: string | number;
    }) => medicalRecordsService.deleteMedicalRecord(seniorId, recordId, etag),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.lists(variables.seniorId) });
      toast.success('Dokument medyczny został usunięty');
    },
    onError: () => {
      toast.error('Nie udało się usunąć dokumentu medycznego');
    },
  });
}

export function useAddMedicalFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ 
      seniorId,
      recordId,
      file,
      etag
    }: { 
      seniorId: string;
      recordId: string;
      file: File;
      etag: string | number;
    }) => medicalRecordsService.addMedicalFile(seniorId, recordId, file, etag),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.detail(variables.seniorId, variables.recordId) });
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.lists(variables.seniorId) });
      toast.success('Plik został dodany');
    },
    onError: () => {
      toast.error('Nie udało się dodać pliku');
    },
  });
}

export function useDeleteMedicalFile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ 
      seniorId,
      recordId,
      fileId,
      etag
    }: { 
      seniorId: string;
      recordId: string;
      fileId: string;
      etag: string | number;
    }) => medicalRecordsService.deleteMedicalFile(seniorId, recordId, fileId, etag),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.detail(variables.seniorId, variables.recordId) });
      queryClient.invalidateQueries({ queryKey: medicalRecordsKeys.lists(variables.seniorId) });
      toast.success('Plik został usunięty');
    },
    onError: () => {
      toast.error('Nie udało się usunąć pliku. Być może jest to ostatni plik tego dokumentu.');
    },
  });
}

export function useDownloadMedicalFile() {
  return useMutation({
    mutationFn: async ({
      seniorId,
      recordId,
      fileId,
      fileName,
    }: {
      seniorId: string;
      recordId: string;
      fileId: string;
      fileName: string;
    }) => {
      const blob = await medicalRecordsService.getFileContent(seniorId, recordId, fileId, 'attachment');
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objectUrl);
    },
    onError: () => {
      toast.error('Nie udało się pobrać pliku');
    },
  });
}
