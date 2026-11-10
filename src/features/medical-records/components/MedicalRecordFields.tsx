import React from 'react';
import { Input, Select, Textarea } from '../../../components/ui';
import type {
  MedicalRecordFormValues,
  MedicalRecordType,
} from '../../../types/medicalRecords.types';
import { RECORD_TYPE_OPTIONS } from '../constants';

interface MedicalRecordFieldsProps {
  values: MedicalRecordFormValues;
  isEditing: boolean;
  onChange: <K extends keyof MedicalRecordFormValues>(
    field: K,
    value: MedicalRecordFormValues[K]
  ) => void;
}

export const MedicalRecordFields: React.FC<MedicalRecordFieldsProps> = ({
  values,
  isEditing,
  onChange,
}) => {
  const disabled = !isEditing;

  return (
    <div className="flex flex-col gap-4">
      <Input
        label="Tytuł"
        placeholder="np. Wyniki badań krwi"
        value={values.title}
        onChange={(e) => onChange('title', e.target.value)}
        disabled={disabled}
        required={isEditing}
        maxLength={200}
      />

      <Select
        label="Typ dokumentu"
        options={RECORD_TYPE_OPTIONS}
        value={values.recordType}
        onChange={(e) => onChange('recordType', e.target.value as MedicalRecordType)}
        disabled={disabled}
        required={isEditing}
      />

      <Input
        label="Data dokumentu"
        type="date"
        value={values.documentDate}
        onChange={(e) => onChange('documentDate', e.target.value)}
        disabled={disabled}
        required={isEditing}
        max={new Date().toISOString().split('T')[0]}
      />

      <Textarea
        label="Opis (opcjonalnie)"
        placeholder={isEditing ? 'Dodatkowe informacje...' : 'Brak opisu'}
        value={values.description}
        onChange={(e) => onChange('description', e.target.value)}
        disabled={disabled}
        maxLength={4000}
        rows={6}
      />
    </div>
  );
};

