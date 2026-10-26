import React, { useRef, useState } from 'react';
import {
  useUpdateMedicalRecord,
  useAddMedicalFile,
  useDeleteMedicalFile,
} from '../../../hooks/mutations/useMedicalRecords';
import type {
  MedicalFileDto,
  MedicalRecordDto,
  MedicalRecordFormValues,
} from '../../../types/medicalRecords.types';
import {
  ALLOWED_FILE_MIME_TYPES,
  MAX_FILE_SIZE_BYTES,
} from '../constants';

const toFormValues = (record: MedicalRecordDto): MedicalRecordFormValues => ({
  title: record.title,
  description: record.description || '',
  recordType: record.recordType,
  documentDate: record.documentDate,
});

export function useMedicalRecordEditor(record: MedicalRecordDto, seniorId: string) {
  const [prevRecord, setPrevRecord] = useState(record);
  const [isEditing, setIsEditing] = useState(false);
  const [values, setValues] = useState<MedicalRecordFormValues>(() => toFormValues(record));
  const [files, setFiles] = useState<MedicalFileDto[]>(record.files);
  const [version, setVersion] = useState<number>(record.version);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (prevRecord !== record) {
    setPrevRecord(record);
    if (prevRecord.recordId !== record.recordId) {
      setIsEditing(false);
      setValues(toFormValues(record));
      setFiles(record.files);
      setVersion(record.version);
    } else if (record.version > version) {
      setVersion(record.version);
      setFiles(record.files);
      if (!isEditing) setValues(toFormValues(record));
    }
  }

  const { mutate: updateRecord, isPending: isSaving } = useUpdateMedicalRecord();
  const { mutateAsync: addFile } = useAddMedicalFile();
  const { mutateAsync: deleteFile } = useDeleteMedicalFile();

  const setField = <K extends keyof MedicalRecordFormValues>(
    field: K,
    value: MedicalRecordFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const startEditing = () => setIsEditing(true);

  const cancelEditing = () => {
    setValues(toFormValues(record));
    setIsEditing(false);
  };

  const canSave = Boolean(values.title.trim() && values.documentDate);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;

    updateRecord(
      {
        seniorId,
        recordId: record.recordId,
        metadata: {
          title: values.title,
          description: values.description || null,
          recordType: values.recordType,
          documentDate: values.documentDate,
        },
        etag: version,
      },
      {
        onSuccess: () => setIsEditing(false),
      }
    );
  };

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!ALLOWED_FILE_MIME_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE_BYTES) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setUploading(true);
    try {
      const newFile = await addFile({
        seniorId,
        recordId: record.recordId,
        file,
        etag: version,
      });
      setFiles((prev) => [...prev, newFile]);
      setVersion((prev) => prev + 1);
    } catch {
      return;
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeFile = async (fileId: string) => {
    setDeletingId(fileId);
    try {
      await deleteFile({
        seniorId,
        recordId: record.recordId,
        fileId,
        etag: version,
      });
      setFiles((prev) => prev.filter((f) => f.fileId !== fileId));
      setVersion((prev) => prev + 1);
    } catch {
      return;
    } finally {
      setDeletingId(null);
    }
  };

  return {
    isEditing,
    values,
    files,
    isSaving,
    canSave,
    uploading,
    deletingId,
    fileInputRef,
    setField,
    startEditing,
    cancelEditing,
    save,
    uploadFile,
    removeFile,
  };
}
