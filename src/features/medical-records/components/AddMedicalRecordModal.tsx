import React, { useState, useRef } from 'react';
import { Upload, X, File as FileIcon } from 'lucide-react';
import { Modal, Button, Input, Select, Textarea } from '../../../components/ui';
import { useCreateMedicalRecord } from '../../../hooks/mutations/useMedicalRecords';
import type { MedicalRecordType } from '../../../types/medicalRecords.types';

const TYPE_OPTIONS: { value: MedicalRecordType; label: string }[] = [
  { value: 'testResult', label: 'Wyniki badań' },
  { value: 'prescription', label: 'Recepta' },
  { value: 'dischargeSummary', label: 'Wypis ze szpitala' },
  { value: 'consultation', label: 'Konsultacja' },
  { value: 'other', label: 'Inne' }
];

interface AddMedicalRecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  seniorId: string;
}

export const AddMedicalRecordModal: React.FC<AddMedicalRecordModalProps> = ({
  isOpen,
  onClose,
  seniorId
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [recordType, setRecordType] = useState<MedicalRecordType>('testResult');
  const [documentDate, setDocumentDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [files, setFiles] = useState<File[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { mutateAsync: createRecord, isPending } = useCreateMedicalRecord();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const validFiles = selectedFiles.filter(f => 
        ['application/pdf', 'image/jpeg', 'image/png'].includes(f.type) && f.size <= 20 * 1024 * 1024
      );
      setFiles(prev => [...prev, ...validFiles].slice(0, 10)); 
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !documentDate) return;
    
    await createRecord({
      seniorId,
      metadata: {
        title,
        description: description || null,
        recordType,
        documentDate
      },
      files
    });
    handleClose();
  };
  
  const handleClose = () => {
    setTitle('');
    setDescription('');
    setRecordType('testResult');
    setDocumentDate(new Date().toISOString().split('T')[0]);
    setFiles([]);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Dodaj dokument medyczny" size="md">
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
              options={TYPE_OPTIONS}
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

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-700">Załączniki (PDF, JPG, PNG - max 20 MB)</span>
          
          <div 
            className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-8 h-8 text-slate-400 mb-2" />
            <p className="text-sm font-medium text-slate-700">Kliknij, aby dodać pliki</p>
            <p className="text-xs text-slate-500 mt-1">Możesz dodać maksymalnie 10 plików</p>
            <input
              type="file"
              multiple
              accept=".pdf,image/jpeg,image/png"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          {files.length > 0 && (
            <div className="flex flex-col gap-2 mt-2">
              {files.map((file, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-slate-50 border border-slate-100 rounded-lg">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <FileIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <span className="text-sm text-slate-700 truncate" title={file.name}>
                      {file.name}
                    </span>
                    <span className="text-xs text-slate-400 flex-shrink-0">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-red-500 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-4">
          <Button variant="secondary" onClick={handleClose} type="button" disabled={isPending}>
            Anuluj
          </Button>
          <Button type="submit" isLoading={isPending} disabled={!title || !documentDate}>
            Zapisz dokument
          </Button>
        </div>
      </form>
    </Modal>
  );
};
