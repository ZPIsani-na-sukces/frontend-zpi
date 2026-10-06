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
import { Badge } from '../../../components/ui';
import type { MedicalRecordDto, MedicalRecordType } from '../../../types/medicalRecords.types';
import { MedicalRecordDetailsModal } from './MedicalRecordDetailsModal';

const TYPE_LABELS: Record<MedicalRecordType, string> = {
  testResult: 'Wyniki badań',
  prescription: 'Recepta',
  dischargeSummary: 'Wypis ze szpitala',
  consultation: 'Konsultacja',
  other: 'Inne'
};

interface MedicalRecordsTableProps {
  records: MedicalRecordDto[];
  seniorId: string;
}

export const MedicalRecordsTable: React.FC<MedicalRecordsTableProps> = ({ records, seniorId }) => {
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecordDto | null>(null);

  return (
    <>
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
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
                <TableCell>
                  <Badge variant="secondary">{TYPE_LABELS[record.recordType]}</Badge>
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
      </div>
      
      {selectedRecord && (
        <MedicalRecordDetailsModal
          isOpen={!!selectedRecord}
          onClose={() => setSelectedRecord(null)}
          record={selectedRecord}
          seniorId={seniorId}
        />
      )}
    </>
  );
};
