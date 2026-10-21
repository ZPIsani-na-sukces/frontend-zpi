import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../../services/auth.service';
import type {
  SessionDto,
  LoginFormValues,
  RegisterFormValues,
  RegistrationDto,
  ConfirmPhoneVerificationRequest,
  StartPhoneVerificationRequest,
  RequestPasswordResetRequest,
  VerifyPasswordResetCodeRequest,
  ResetPasswordRequest,
  ChallengeDto,
} from '../../types/auth.types';

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation<SessionDto, Error, LoginFormValues>({
    mutationFn: (credentials) => authService.login(credentials),
    onSuccess: () => {
      queryClient.clear();
    },
  });
};

export const useRegister = () => {
  return useMutation<RegistrationDto, Error, RegisterFormValues>({
    mutationFn: (data) => authService.register(data),
  });
};

export const useConfirmPhoneVerification = () => {
  return useMutation<void, Error, ConfirmPhoneVerificationRequest>({
    mutationFn: (data) => authService.confirmPhoneVerification(data),
  });
};

export const useStartPhoneVerification = () => {
  return useMutation<ChallengeDto, Error, StartPhoneVerificationRequest>({
    mutationFn: (data) => authService.startPhoneVerification(data),
  });
};

export const useRequestPasswordReset = () => {
  return useMutation<ChallengeDto, Error, RequestPasswordResetRequest>({
    mutationFn: (data) => authService.requestPasswordReset(data),
  });
};

export const useVerifyPasswordResetCode = () => {
  return useMutation<void, Error, VerifyPasswordResetCodeRequest>({
    mutationFn: (data) => authService.verifyPasswordResetCode(data),
  });
};

export const useResetPassword = () => {
  return useMutation<void, Error, ResetPasswordRequest>({
    mutationFn: (data) => authService.resetPassword(data),
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.clear();
    },
    onSettled: () => {
      queryClient.clear();
    },
    meta: {
      successMessage: 'Pomyślnie wylogowano',
    },
  });
};
