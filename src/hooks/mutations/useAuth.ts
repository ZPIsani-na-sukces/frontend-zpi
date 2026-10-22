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
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useRegister = () => {
  return useMutation<RegistrationDto, Error, RegisterFormValues>({
    mutationFn: (data) => authService.register(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useConfirmPhoneVerification = () => {
  return useMutation<void, Error, ConfirmPhoneVerificationRequest>({
    mutationFn: (data) => authService.confirmPhoneVerification(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useStartPhoneVerification = () => {
  return useMutation<ChallengeDto, Error, StartPhoneVerificationRequest>({
    mutationFn: (data) => authService.startPhoneVerification(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useRequestPasswordReset = () => {
  return useMutation<ChallengeDto, Error, RequestPasswordResetRequest>({
    mutationFn: (data) => authService.requestPasswordReset(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useVerifyPasswordResetCode = () => {
  return useMutation<void, Error, VerifyPasswordResetCodeRequest>({
    mutationFn: (data) => authService.verifyPasswordResetCode(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useResetPassword = () => {
  return useMutation<void, Error, ResetPasswordRequest>({
    mutationFn: (data) => authService.resetPassword(data),
    meta: {
      hideErrorToast: true,
    },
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
