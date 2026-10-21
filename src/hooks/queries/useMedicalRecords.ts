import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { medicalRecordsService } from '../../services/medicalRecords.service';
import type { MedicalRecordType } from '../../types/medicalRecords.types';

type MedicalRecordsFilters = {
  search?: string;
  recordType?: MedicalRecordType | '';
  documentDateFrom?: string;
  documentDateTo?: string;
  sort?: string;
};

export const medicalRecordsKeys = {
  all: (seniorId: string) => ['medicalRecords', seniorId] as const,
  lists: (seniorId: string) => [...medicalRecordsKeys.all(seniorId), 'list'] as const,
  list: (seniorId: string, filters: MedicalRecordsFilters) => [...medicalRecordsKeys.lists(seniorId), { filters }] as const,
  details: (seniorId: string) => [...medicalRecordsKeys.all(seniorId), 'detail'] as const,
  detail: (seniorId: string, recordId: string) => [...medicalRecordsKeys.details(seniorId), recordId] as const,
};

export function useMedicalRecordsList(seniorId: string | undefined, filters: MedicalRecordsFilters) {
  return useInfiniteQuery({
    queryKey: medicalRecordsKeys.list(seniorId!, filters),
    queryFn: ({ pageParam }) => medicalRecordsService.getMedicalRecords(
      seniorId!,
      filters.search || undefined,
      (filters.recordType as MedicalRecordType) || undefined,
      filters.documentDateFrom || undefined,
      filters.documentDateTo || undefined,
      filters.sort || undefined,
      pageParam as string | undefined
    ),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    enabled: !!seniorId,
  });
}

export function useMedicalRecord(seniorId: string | undefined, recordId: string | undefined) {
  return useQuery({
    queryKey: medicalRecordsKeys.detail(seniorId!, recordId!),
    queryFn: () => medicalRecordsService.getMedicalRecord(seniorId!, recordId!),
    enabled: !!seniorId && !!recordId,
  });
}
