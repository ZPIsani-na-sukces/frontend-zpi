import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { careService } from '../../services/care.service';
import type { InvitationStatus, CreateCareInvitationRequest } from '../../types/care.types';

export const careKeys = {
  all: ['care'] as const,
  seniors: (search?: string) => [...careKeys.all, 'seniors', search] as const,
  invitations: (direction?: 'received' | 'sent', status?: InvitationStatus) => 
    [...careKeys.all, 'invitations', direction, status] as const,
};

export const useSeniors = (search?: string) => {
  return useQuery({
    queryKey: careKeys.seniors(search),
    queryFn: () => careService.getSeniors(search),
  });
};

export const useCareInvitations = (direction: 'received' | 'sent' = 'received', status?: InvitationStatus) => {
  return useQuery({
    queryKey: careKeys.invitations(direction, status),
    queryFn: () => careService.getCareInvitations(direction, status),
  });
};

export const useCreateCareInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCareInvitationRequest) => careService.createCareInvitation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careKeys.invitations('sent') });
    },
  });
};
