import React from 'react';
import { File as FileIcon, Upload, X } from 'lucide-react';
import { MAX_FILES_COUNT } from '../constants';

interface PendingFilesSectionProps {
  files: File[];
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: (index: number) => void;
}

export const PendingFilesSection: React.FC<PendingFilesSectionProps> = ({
  files,
  fileInputRef,
  onSelect,
  onRemove,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-label-medium  px-0.5">Załączniki (PDF, JPG, PNG - max 20 MB)</h4>

      <div
        className="border-2 border-dashed border-input-border-subtle rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-background transition-colors"
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="w-8 h-8 text-input-helper mb-2" />
        <p className="text-label-medium text-on-surface">Kliknij, aby dodać pliki</p>
        <p className="text-caption text-on-surface-variant mt-1">
          Możesz dodać maksymalnie {MAX_FILES_COUNT} plików
        </p>
        <input
          type="file"
          multiple
          accept=".pdf,image/jpeg,image/png"
          aria-label="Dodaj pliki"
          className="hidden"
          ref={fileInputRef}
          onChange={onSelect}
        />
      </div>

      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          {files.map((file, i) => (
            <div
              key={`${file.name}-${i}`}
              className="flex items-center justify-between gap-2 p-3 bg-background border border-input-border-subtle/60 rounded-xl"
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <FileIcon className="w-4 h-4 text-input-helper shrink-0" />
                <span className="text-body-small text-on-surface truncate" title={file.name}>
                  {file.name}
                </span>
                <span className="text-caption text-input-helper shrink-0">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemove(i)}
                className="p-2 rounded-md text-input-helper hover:text-error hover:bg-surface transition-colors cursor-pointer shrink-0"
                aria-label="Usuń plik"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
