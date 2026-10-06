import React, { useState } from 'react';
import { Download, File, Edit, Trash2 } from 'lucide-react';
import { Modal, Button, Badge } from '../../../components/ui';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import type { MedicalRecordDto, MedicalRecordType } from '../../../types/medicalRecords.types';
import { medicalRecordsService } from '../../../services/medicalRecords.service';
import { useDeleteMedicalRecord } from '../../../hooks/mutations/useMedicalRecords';
import { EditMedicalRecordModal } from './EditMedicalRecordModal';

const TYPE_LABELS: Record<MedicalRecordType, string> = {
  testResult: 'Wyniki badań',
  prescription: 'Recepta',
  dischargeSummary: 'Wypis ze szpitala',
  consultation: 'Konsultacja',
  other: 'Inne'
};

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
  
  const { mutateAsync: deleteRecord, isPending: isDeleting } = useDeleteMedicalRecord();

  const handleDownload = (fileId: string) => {
    const url = medicalRecordsService.getFileContentUrl(seniorId, record.recordId, fileId);
    window.open(url, '_blank');
  };

  const handleDelete = async () => {
    await deleteRecord({ seniorId, recordId: record.recordId });
    setIsDeleteDialogOpen(false);
    onClose();
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title={record.title} size="md">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <Badge variant="secondary">{TYPE_LABELS[record.recordType]}</Badge>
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
                  <div key={file.fileId} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <File className="w-5 h-5 text-slate-400 flex-shrink-0" />
                      <span className="text-sm text-slate-700 truncate" title={file.originalName}>
                        {file.originalName}
                      </span>
                    </div>
                    <Button variant="text" size="sm" onClick={() => handleDownload(file.fileId)}>
                      <Download className="w-4 h-4 mr-2" />
                      Pobierz
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500 italic">Brak załączonych plików.</p>
            )}
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-2">
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setIsEditModalOpen(true)}>
                <Edit className="w-4 h-4 mr-2" />
                Edytuj
              </Button>
              <Button variant="danger" onClick={() => setIsDeleteDialogOpen(true)}>
                <Trash2 className="w-4 h-4 mr-2" />
                Usuń
              </Button>
            </div>
            <Button variant="secondary" onClick={onClose}>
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
