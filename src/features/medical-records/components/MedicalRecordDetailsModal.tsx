import React, { useState } from 'react';
import { Download, File, Edit, Trash2 } from 'lucide-react';
import { Modal, Button, Badge } from '../../../components/ui';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import type { MedicalRecordDto, MedicalFileDto } from '../../../types/medicalRecords.types';
import { useDeleteMedicalRecord, useDownloadMedicalFile } from '../../../hooks/mutations/useMedicalRecords';
import { EditMedicalRecordModal } from './EditMedicalRecordModal';
import { RECORD_TYPE_LABELS } from '../constants';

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
  seniorId
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  
  const { mutate: deleteRecord, isPending: isDeleting } = useDeleteMedicalRecord();
  const { mutate: downloadFile, isPending: isDownloading, variables: downloadingVars } = useDownloadMedicalFile();

  const handleDownload = (file: MedicalFileDto) => {
    downloadFile({
      seniorId,
      recordId: record.recordId,
      fileId: file.fileId,
      fileName: file.originalName
    });
  };

  const handleDelete = () => {
    deleteRecord(
      {
        seniorId,
        recordId: record.recordId,
        etag: record.version
      },
      {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
          onClose();
        },
      }
    );
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={record.title} size="md">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <Badge variant="secondary">{RECORD_TYPE_LABELS[record.recordType]}</Badge>
              <span className="text-sm font-medium text-slate-700">Data: {record.documentDate}</span>
            </div>
          </div>

          {record.description && (
            <div>
              <h4 className="text-sm font-medium text-slate-900 mb-2">Opis</h4>
              <p className="text-sm text-slate-600 whitespace-pre-wrap bg-slate-50 p-4 rounded-lg border border-slate-100">
                {record.description}
              </p>
            </div>
          )}

          <div>
            <h4 className="text-sm font-medium text-slate-900 mb-2">Załączone pliki</h4>
            {record.files.length > 0 ? (
              <div className="flex flex-col gap-2">
                {record.files.map(file => (
                  <div key={file.fileId} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg gap-2">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <File className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="text-sm text-slate-700 truncate" title={file.originalName}>
                        {file.originalName}
                      </span>
                    </div>
                    <Button
                      variant="text"
                      size="sm"
                      onClick={() => handleDownload(file)}
                      isLoading={isDownloading && downloadingVars?.fileId === file.fileId}
                      disabled={isDownloading}
                      className="shrink-0"
                    >
                      <Download className="w-4 h-4 mr-1.5" />
                      Pobierz
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 italic">Brak załączonych plików.</p>
            )}
          </div>
          
          <div className="flex flex-col-reverse sm:flex-row justify-between sm:items-center gap-3 pt-4 border-t border-slate-100 mt-2">
            <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Button variant="secondary" onClick={() => setIsEditModalOpen(true)} className="w-full sm:w-auto">
                <Edit className="w-4 h-4 mr-2" />
                Edytuj
              </Button>
              <Button variant="danger" onClick={() => setIsDeleteDialogOpen(true)} className="w-full sm:w-auto">
                <Trash2 className="w-4 h-4 mr-2" />
                Usuń
              </Button>
            </div>
            <Button variant="secondary" onClick={onClose} className="w-full sm:w-auto">
              Zamknij
            </Button>
          </div>
        </div>
      </Modal>

      {isEditModalOpen && (
        <EditMedicalRecordModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          record={record}
          seniorId={seniorId}
        />
      )}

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
