import { useInfiniteQuery } from '@tanstack/react-query';
import { careService } from '../../services/care.service';
import type { InvitationStatus } from '../../types/care.types';

export const careKeys = {
  all: ['care'] as const,
  seniors: (search?: string, limit?: number) => [...careKeys.all, 'seniors', search, limit] as const,
  invitations: (direction?: 'received' | 'sent', status?: InvitationStatus, limit?: number) => 
    [...careKeys.all, 'invitations', direction, status, limit] as const,
};

export const useSeniors = (search?: string, limit: number = 10) => {
  return useInfiniteQuery({
    queryKey: careKeys.seniors(search, limit),
    queryFn: ({ pageParam }) => careService.getSeniors(search, pageParam as string | undefined, limit),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
  });
};

export const useCareInvitations = (direction: 'received' | 'sent' = 'received', status?: InvitationStatus, limit: number = 10) => {
  return useInfiniteQuery({
    queryKey: careKeys.invitations(direction, status, limit),
    queryFn: ({ pageParam }) => careService.getCareInvitations(direction, status, pageParam as string | undefined, limit),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
  });
};
