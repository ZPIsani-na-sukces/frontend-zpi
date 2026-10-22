import React, { useState } from 'react';
import { Modal, Button, Input, Select, Textarea } from '../../../components/ui';
import { Upload, X, File as FileIcon } from 'lucide-react';
import { useUpdateMedicalRecord, useAddMedicalFile, useDeleteMedicalFile } from '../../../hooks/mutations/useMedicalRecords';
import type { MedicalRecordDto, MedicalRecordType, MedicalFileDto } from '../../../types/medicalRecords.types';
import { 
  RECORD_TYPE_OPTIONS, 
  ALLOWED_FILE_MIME_TYPES, 
  MAX_FILE_SIZE_BYTES 
} from '../constants';

interface EditMedicalRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: MedicalRecordDto;
  seniorId: string;
}

export const EditMedicalRecordModal: React.FC<EditMedicalRecordModalProps> = ({
  isOpen,
  onClose,
  record,
  seniorId
}) => {
  const [prevRecord, setPrevRecord] = useState(record);
  const [title, setTitle] = useState(record.title);
  const [description, setDescription] = useState(record.description || '');
  const [recordType, setRecordType] = useState<MedicalRecordType>(record.recordType);
  const [documentDate, setDocumentDate] = useState(record.documentDate);
  const [files, setFiles] = useState<MedicalFileDto[]>(record.files);
  const [version, setVersion] = useState<number>(record.version);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  if (prevRecord !== record) {
    setPrevRecord(record);
    if (prevRecord.recordId !== record.recordId) {
      setTitle(record.title);
      setDescription(record.description || '');
      setRecordType(record.recordType);
      setDocumentDate(record.documentDate);
      setFiles(record.files);
      setVersion(record.version);
    } else if (record.version > version) {
      setVersion(record.version);
    }
  }
  
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const { mutate: updateRecord, isPending } = useUpdateMedicalRecord();
  const { mutateAsync: addFile } = useAddMedicalFile();
  const { mutateAsync: deleteFile } = useDeleteMedicalFile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !documentDate) return;
    
    updateRecord(
      {
        seniorId,
        recordId: record.recordId,
        metadata: {
          title,
          description: description || null,
          recordType,
          documentDate
        },
        etag: version
      },
      {
        onSuccess: onClose,
      }
    );
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (!ALLOWED_FILE_MIME_TYPES.includes(file.type) || file.size > MAX_FILE_SIZE_BYTES) {
        return;
      }
      
      setUploading(true);
      try {
        const newFile = await addFile({
          seniorId,
          recordId: record.recordId,
          file,
          etag: version
        });
        setFiles(prev => [...prev, newFile]);
        setVersion(prev => prev + 1);
      } catch {
        return;
      } finally {
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  const handleDeleteFile = async (fileId: string) => {
    setDeletingId(fileId);
    try {
      await deleteFile({
        seniorId,
        recordId: record.recordId,
        fileId,
        etag: version
      });
      setFiles(prev => prev.filter(f => f.fileId !== fileId));
      setVersion(prev => prev + 1);
    } catch {
      return;
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edytuj dokument medyczny" size="xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Tytuł"
          placeholder="np. Wyniki badań krwi"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          maxLength={200}
        />
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Select
              label="Typ dokumentu"
              options={RECORD_TYPE_OPTIONS}
              value={recordType}
              onChange={e => setRecordType(e.target.value as MedicalRecordType)}
              required
            />
          </div>
          <div className="flex-1">
            <Input
              label="Data dokumentu"
              type="date"
              value={documentDate}
              onChange={e => setDocumentDate(e.target.value)}
              required
              max={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        <Textarea
          label="Opis (opcjonalnie)"
          placeholder="Dodatkowe informacje..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          maxLength={4000}
          rows={4}
        />

        <div className="flex flex-col gap-2 mt-2">
          <span className="text-sm font-medium text-slate-700">Zarządzanie załącznikami</span>
          <p className="text-xs text-slate-500 mb-2">Zmiany na plikach zapisują się natychmiast.</p>
          
          {files.length > 0 ? (
            <div className="flex flex-col gap-2 mb-2">
              {files.map(file => (
                <div key={file.fileId} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-lg">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-sm text-slate-700 truncate" title={file.originalName}>
                      {file.originalName}
                    </span>
                    <span className="text-xs text-slate-400 flex-shrink-0">
                      {(file.sizeBytes / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteFile(file.fileId)}
                    disabled={deletingId === file.fileId}
                    className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-red-500 transition-colors disabled:opacity-50"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 italic mb-2">Brak załączonych plików.</p>
          )}

          <div 
            className="border-2 border-dashed border-slate-300 rounded-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors"
            onClick={() => !uploading && fileInputRef.current?.click()}
          >
            <Upload className="w-6 h-6 text-slate-400 mb-2" />
            <p className="text-sm font-medium text-slate-700">
              {uploading ? 'Wgrywanie...' : 'Kliknij, aby wgrać nowy plik'}
            </p>
            <input
              type="file"
              accept=".pdf,image/jpeg,image/png"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
              disabled={uploading}
            />
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-4 border-t border-slate-100 mt-4">
          <Button variant="secondary" onClick={onClose} type="button" disabled={isPending} className="w-full sm:w-auto">
            Anuluj
          </Button>
          <Button type="submit" isLoading={isPending} disabled={!title || !documentDate} className="w-full sm:w-auto">
            Zapisz zmiany
          </Button>
        </div>
      </form>
    </Modal>
  );
};
