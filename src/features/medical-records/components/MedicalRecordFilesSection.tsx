import React from 'react';
import { Download, File as FileIcon, Upload, X } from 'lucide-react';
import { Button } from '../../../components/ui';
import type { MedicalFileDto } from '../../../types/medicalRecords.types';

interface MedicalRecordFilesSectionProps {
  files: MedicalFileDto[];
  isEditing: boolean;
  uploading: boolean;
  deletingId: string | null;
  downloadingId: string | null;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onDownload: (file: MedicalFileDto) => void;
  onDelete: (fileId: string) => void;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const MedicalRecordFilesSection: React.FC<MedicalRecordFilesSectionProps> = ({
  files,
  isEditing,
  uploading,
  deletingId,
  downloadingId,
  fileInputRef,
  onDownload,
  onDelete,
  onUpload,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h4 className="text-label-medium text-on-surface px-0.5">Załączone pliki</h4>
        {isEditing && (
          <p className="text-caption text-on-surface-variant px-0.5">
            Zmiany na plikach zapisują się natychmiast.
          </p>
        )}
      </div>

      {files.length > 0 ? (
        <div className="flex flex-col gap-2">
          {files.map((file) => (
            <div
              key={file.fileId}
              className="flex items-center justify-between gap-2 p-3 bg-background border border-input-border-subtle/60 rounded-xl"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <FileIcon className="w-4 h-4 text-input-helper shrink-0" />
                <span className="text-body-small text-on-surface truncate" title={file.originalName}>
                  {file.originalName}
                </span>
                <span className="text-caption text-input-helper shrink-0">
                  {(file.sizeBytes / 1024 / 1024).toFixed(2)} MB
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Button
                  variant="text"
                  size="sm"
                  onClick={() => onDownload(file)}
                  isLoading={downloadingId === file.fileId}
                  disabled={downloadingId !== null}
                >
                  <Download className="w-4 h-4 mr-1.5" />
                  Pobierz
                </Button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => onDelete(file.fileId)}
                    disabled={deletingId === file.fileId}
                    className="p-2 rounded-md text-input-helper hover:text-error hover:bg-surface transition-colors disabled:opacity-50 cursor-pointer"
                    aria-label="Usuń plik"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-body-small text-on-surface-variant italic px-0.5">Brak załączonych plików.</p>
      )}

      {isEditing && (
        <div
          className="border-2 border-dashed border-input-border-subtle rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-background transition-colors"
          onClick={() => !uploading && fileInputRef.current?.click()}
        >
          <Upload className="w-6 h-6 text-input-helper mb-2" />
          <p className="text-label-medium text-on-surface">
            {uploading ? 'Wgrywanie...' : 'Kliknij, aby wgrać nowy plik'}
          </p>
          <input
            type="file"
            accept=".pdf,image/jpeg,image/png"
            aria-label="Wgraj nowy plik"
            className="hidden"
            ref={fileInputRef}
            onChange={onUpload}
            disabled={uploading}
          />
        </div>
      )}
    </div>
  );
};

