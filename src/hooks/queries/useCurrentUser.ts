import { useQuery } from '@tanstack/react-query';
import { authService } from '../../services/auth.service';
import type { AccountDto, AccountVerificationStatusDto } from '../../types/auth.types';

export const CURRENT_USER_QUERY_KEY = ['currentUser'] as const;
export const VERIFICATION_STATUS_QUERY_KEY = ['verificationStatus'] as const;

export const useCurrentUser = () => {
  return useQuery<AccountDto, Error>({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: () => authService.getMe(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useVerificationStatus = () => {
  return useQuery<AccountVerificationStatusDto, Error>({
    queryKey: VERIFICATION_STATUS_QUERY_KEY,
    queryFn: () => authService.getVerificationStatus(),
    staleTime: 2 * 60 * 1000,
  });
};
