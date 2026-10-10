import { useQuery } from '@tanstack/react-query';
import { authService } from '../../services/auth.service';
import { tokenStorage } from '../../api/client';
import type { AccountDto } from '../../types/auth.types';

export const CURRENT_USER_QUERY_KEY = ['currentUser'] as const;

export const useCurrentUser = () => {
  return useQuery<AccountDto, Error>({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: () => authService.getMe(),
    enabled: Boolean(tokenStorage.getToken()),
    staleTime: 5 * 60 * 1000,
  });
};

