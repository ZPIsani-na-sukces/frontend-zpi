import React, { useState, useRef } from 'react';
import { Modal, Button } from '../../../components/ui';
import { useCreateMedicalRecord } from '../../../hooks/mutations/useMedicalRecords';
import type { MedicalRecordFormValues } from '../../../types/medicalRecords.types';
import { ALLOWED_FILE_MIME_TYPES, MAX_FILE_SIZE_BYTES, MAX_FILES_COUNT } from '../constants';
import { MedicalRecordFields } from './MedicalRecordFields';
import { PendingFilesSection } from './PendingFilesSection';

const FORM_ID = 'add-medical-record-form';

const getInitialValues = (): MedicalRecordFormValues => ({
  title: '',
  description: '',
  recordType: 'testResult',
  documentDate: new Date().toISOString().split('T')[0],
});

interface AddMedicalRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  seniorId: string;
}

export const AddMedicalRecordModal: React.FC<AddMedicalRecordModalProps> = ({
  isOpen,
  onClose,
  seniorId,
}) => {
  const [values, setValues] = useState<MedicalRecordFormValues>(getInitialValues);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: createRecord, isPending } = useCreateMedicalRecord();

  const setField = <K extends keyof MedicalRecordFormValues>(
    field: K,
    value: MedicalRecordFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const validFiles = Array.from(e.target.files).filter(
        (f) => ALLOWED_FILE_MIME_TYPES.includes(f.type) && f.size <= MAX_FILE_SIZE_BYTES
      );
      setFiles((prev) => [...prev, ...validFiles].slice(0, MAX_FILES_COUNT));
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClose = () => {
    setValues(getInitialValues());
    setFiles([]);
    onClose();
  };

  const canSave = Boolean(values.title.trim() && values.documentDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;

    createRecord(
      {
        seniorId,
        metadata: {
          title: values.title,
          description: values.description || null,
          recordType: values.recordType,
          documentDate: values.documentDate,
        },
        files,
      },
      {
        onSuccess: handleClose,
      }
    );
  };

  const footer = (
    <div className="flex w-full flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3">
      <Button variant="secondary" onClick={handleClose} disabled={isPending} className="w-full sm:w-auto">
        Anuluj
      </Button>
      <Button
        type="submit"
        form={FORM_ID}
        isLoading={isPending}
        disabled={!canSave}
        className="w-full sm:w-auto"
      >
        Zapisz dokument
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="full"
      title="Dodaj dokument medyczny"
      description="Uzupełnij dane dokumentu i dodaj załączniki"
      footer={footer}
    >
      <form
        id={FORM_ID}
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 w-full max-w-6xl mx-auto p-4 sm:p-6"
      >
        <MedicalRecordFields values={values} isEditing onChange={setField} />
        <PendingFilesSection
          files={files}
          fileInputRef={fileInputRef}
          onSelect={handleFileChange}
          onRemove={removeFile}
        />
      </form>
    </Modal>
  );
};
