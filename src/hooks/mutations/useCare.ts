import { useMutation, useQueryClient } from '@tanstack/react-query';
import { careService } from '../../services/care.service';
import { careKeys } from '../queries/useCare';
import type { CreateCareInvitationRequest } from '../../types/care.types';

export const useCreateCareInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCareInvitationRequest) => careService.createCareInvitation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careKeys.invitations('sent') });
    },
    meta: {
      successMessage: 'Wysłano zaproszenie',
      errorMessage: 'Nie udało się wysłać zaproszenia',
    },
  });
};
