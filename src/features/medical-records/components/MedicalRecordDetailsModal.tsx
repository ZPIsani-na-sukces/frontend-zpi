import React, { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { Modal, Button } from '../../../components/ui';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import type { MedicalRecordDto, MedicalFileDto } from '../../../types/medicalRecords.types';
import { useDeleteMedicalRecord, useDownloadMedicalFile } from '../../../hooks/mutations/useMedicalRecords';
import { useMedicalRecordEditor } from '../hooks/useMedicalRecordEditor';
import { MedicalRecordFields } from './MedicalRecordFields';
import { MedicalRecordFilesSection } from './MedicalRecordFilesSection';

const FORM_ID = 'medical-record-form';

interface MedicalRecordDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: MedicalRecordDto;
  seniorId: string;
}

export const MedicalRecordDetailsModal: React.FC<MedicalRecordDetailsModalProps> = ({
  isOpen,
  onClose,
  record,
  seniorId,
}) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const editor = useMedicalRecordEditor(record, seniorId);
  const { mutate: deleteRecord, isPending: isDeleting } = useDeleteMedicalRecord();
  const { mutate: downloadFile, isPending: isDownloading, variables: downloadingVars } = useDownloadMedicalFile();

  const handleDownload = (file: MedicalFileDto) => {
    downloadFile({
      seniorId,
      recordId: record.recordId,
      fileId: file.fileId,
      fileName: file.originalName,
    });
  };

  const handleDelete = () => {
    deleteRecord(
      {
        seniorId,
        recordId: record.recordId,
        etag: record.version,
      },
      {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
          onClose();
        },
      }
    );
  };

  const footer = editor.isEditing ? (
    <div className="flex w-full flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3">
      <Button
        variant="secondary"
        onClick={editor.cancelEditing}
        disabled={editor.isSaving}
        className="w-full sm:w-auto"
      >
        Anuluj
      </Button>
      <Button
        type="submit"
        form={FORM_ID}
        isLoading={editor.isSaving}
        disabled={!editor.canSave}
        className="w-full sm:w-auto"
      >
        Zapisz zmiany
      </Button>
    </div>
  ) : (
    <div className="flex w-full flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
      <Button variant="danger" onClick={() => setIsDeleteDialogOpen(true)} className="w-full sm:w-auto">
        <Trash2 className="w-4 h-4 mr-2" />
        Usuń
      </Button>
      <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
        <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">
          Zamknij
        </Button>
        <Button onClick={editor.startEditing} className="w-full sm:w-auto">
          <Edit className="w-4 h-4 mr-2" />
          Edytuj
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="full"
        title={record.title}
        description={editor.isEditing ? 'Tryb edycji – wprowadź zmiany i zapisz' : 'Podgląd dokumentu medycznego'}
        footer={footer}
      >
        <form
          id={FORM_ID}
          onSubmit={editor.save}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 w-full max-w-6xl mx-auto p-4 sm:p-6"
        >
          <MedicalRecordFields
            values={editor.values}
            isEditing={editor.isEditing}
            onChange={editor.setField}
          />
          <MedicalRecordFilesSection
            files={editor.files}
            isEditing={editor.isEditing}
            uploading={editor.uploading}
            deletingId={editor.deletingId}
            downloadingId={isDownloading ? (downloadingVars?.fileId ?? null) : null}
            fileInputRef={editor.fileInputRef}
            onDownload={handleDownload}
            onDelete={editor.removeFile}
            onUpload={editor.uploadFile}
          />
        </form>
      </Modal>

      {isDeleteDialogOpen && (
        <ConfirmDialog
          isOpen={isDeleteDialogOpen}
          onClose={() => setIsDeleteDialogOpen(false)}
          onConfirm={handleDelete}
          title="Usuń dokument medyczny"
          description="Czy na pewno chcesz usunąć ten dokument medyczny? Tej operacji nie można cofnąć."
          confirmText="Usuń"
          cancelText="Anuluj"
          variant="danger"
          isLoading={isDeleting}
        />
      )}
    </>
  );
};
