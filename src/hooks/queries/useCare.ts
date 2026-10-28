import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { careService } from '../../services/care.service';

export const careKeys = {
  all: ['care'] as const,
  seniors: (search?: string, limit?: number) =>
    [...careKeys.all, 'seniors', search, limit] as const,
  invitationPreview: (code: string) =>
    [...careKeys.all, 'invitation-preview', code] as const,
};

export const useSeniors = (search?: string, limit: number = 5) => {
  return useInfiniteQuery({
    queryKey: careKeys.seniors(search, limit),
    queryFn: ({ pageParam }) =>
      careService.getSeniors(search, pageParam as string | undefined, limit),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
  });
};

export const useCareInvitationPreview = (code: string | null) => {
  return useQuery({
    queryKey: careKeys.invitationPreview(code ?? ''),
    queryFn: () => careService.getCareInvitationPreview(code!),
    enabled: Boolean(code && /^[0-9]{6}$/.test(code)),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    meta: {
      errorMessage: 'Nie udało się zweryfikować kodu zaproszenia',
    },
  });
};
