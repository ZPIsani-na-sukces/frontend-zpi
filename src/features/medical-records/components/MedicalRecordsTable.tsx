import React, { useState } from 'react';
import { FileText, Paperclip } from 'lucide-react';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '../../../components/ui/Table';
import { Card } from '../../../components/ui';
import type { MedicalRecordDto } from '../../../types/medicalRecords.types';
import { MedicalRecordDetailsModal } from './MedicalRecordDetailsModal';
import { RECORD_TYPE_LABELS } from '../constants';

interface MedicalRecordsTableProps {
  records: MedicalRecordDto[];
  seniorId: string;
}

export const MedicalRecordsTable: React.FC<MedicalRecordsTableProps> = ({ records, seniorId }) => {
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecordDto | null>(null);
  const activeRecord = selectedRecord
    ? (records.find((r) => r.recordId === selectedRecord.recordId) ?? selectedRecord)
    : null;

  return (
    <>
      <Card className="hidden md:block overflow-hidden p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-32">Data</TableHead>
              <TableHead>Tytuł</TableHead>
              <TableHead className="w-48">Typ dokumentu</TableHead>
              <TableHead className="w-32 text-right">Załączniki</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((record) => (
              <TableRow 
                key={record.recordId} 
                className="cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => setSelectedRecord(record)}
              >
                <TableCell className="whitespace-nowrap font-medium text-slate-700">
                  {record.documentDate}
                </TableCell>
                <TableCell>
                  <div className="font-medium text-slate-900">{record.title}</div>
                  {record.description && (
                    <div className="text-sm text-slate-500 line-clamp-1 mt-1">
                      {record.description}
                    </div>
                  )}
                </TableCell>
                <TableCell className="text-gray-600 font-medium">
                  {RECORD_TYPE_LABELS[record.recordType]}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end text-sm text-slate-500">
                    {record.files.length > 0 ? (
                      <span className="flex items-center gap-1.5">
                        <Paperclip className="w-4 h-4" />
                        {record.files.length}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-slate-400">
                        <FileText className="w-4 h-4" />
                        -
                      </span>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <div className="flex flex-col gap-3 md:hidden">
        {records.map((record) => (
          <Card
            key={record.recordId}
            className="p-4 shadow-xs cursor-pointer hover:border-primary/40 transition-colors"
            onClick={() => setSelectedRecord(record)}
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
              <div className="flex items-center gap-2 flex-wrap text-caption text-gray-500">
                <span className="font-semibold text-gray-600">
                  {RECORD_TYPE_LABELS[record.recordType]}
                </span>
                <span className="text-gray-300">|</span>
                <span className="font-medium">
                  {record.documentDate}
                </span>
              </div>

              <div className="shrink-0 text-caption text-gray-500 font-medium">
                {record.files.length > 0 ? (
                  <span className="inline-flex items-center gap-1 text-primary font-semibold">
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>{record.files.length}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-gray-400">
                    <FileText className="w-3.5 h-3.5" />
                    <span>0</span>
                  </span>
                )}
              </div>
            </div>

            <div className="pt-2.5">
              <h4 className="text-label-large font-bold text-gray-900 break-words">
                {record.title}
              </h4>
              {record.description && (
                <p className="text-body-small text-gray-600 mt-1 line-clamp-2 break-words">
                  {record.description}
                </p>
              )}
            </div>
          </Card>
        ))}
      </div>
      
      {activeRecord && (
        <MedicalRecordDetailsModal
          isOpen={!!activeRecord}
          onClose={() => setSelectedRecord(null)}
          record={activeRecord}
          seniorId={seniorId}
        />
      )}
    </>
  );
};
