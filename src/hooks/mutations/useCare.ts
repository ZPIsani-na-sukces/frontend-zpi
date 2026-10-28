import { useMutation, useQueryClient } from '@tanstack/react-query';
import { careService } from '../../services/care.service';
import { careKeys } from '../queries/useCare';
import type { InvitationCodeRequest } from '../../types/care.types';

export const useCreateCareInvitation = () => {
  return useMutation({
    mutationFn: () => careService.createCareInvitation(),
    meta: {
      successMessage: 'Kod zaproszenia jest gotowy',
      errorMessage: 'Nie udało się wygenerować kodu zaproszenia',
    },
  });
};

export const useAcceptCareInvitation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InvitationCodeRequest) =>
      careService.acceptCareInvitation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careKeys.all });
    },
    meta: {
      successMessage: 'Pomyślnie połączono konta',
      errorMessage: 'Nie udało się zatwierdzić połączenia',
    },
  });
};

export const useRemoveCareRelationship = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (relationshipId: string) =>
      careService.removeCareRelationship(relationshipId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: careKeys.all });
    },
    meta: {
      successMessage: 'Usunięto połączenie z podopiecznym',
      errorMessage: 'Nie udało się usunąć połączenia',
    },
  });
};
