import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../../services/auth.service';
import {
  CURRENT_USER_QUERY_KEY,
  VERIFICATION_STATUS_QUERY_KEY,
} from '../queries/useCurrentUser';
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
  AccountDto,
  UpdateProfileRequest,
  StartEmailChangeRequest,
  UpdateEmailRequest,
  StartPhoneNumberChangeRequest,
  UpdatePhoneNumberRequest,
  ChangePasswordRequest,
  ConfirmEmailVerificationRequest,
  DeleteAccountRequest,
  AccountDeletionDto,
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

export interface UpdateProfileVariables {
  data: UpdateProfileRequest;
  etag: string | number;
}

export interface UpdateEmailVariables {
  data: UpdateEmailRequest;
  etag: string | number;
}

export interface UpdatePhoneNumberVariables {
  data: UpdatePhoneNumberRequest;
  etag: string | number;
}

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  return useMutation<AccountDto, Error, UpdateProfileVariables>({
    mutationFn: ({ data, etag }) => authService.updateProfile(data, etag),
    onSuccess: (updatedAccount) => {
      queryClient.setQueryData<AccountDto>(CURRENT_USER_QUERY_KEY, updatedAccount);
    },
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useStartEmailChange = () => {
  return useMutation<ChallengeDto, Error, StartEmailChangeRequest>({
    mutationFn: (data) => authService.startEmailChange(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useUpdateEmail = () => {
  const queryClient = useQueryClient();
  return useMutation<AccountDto, Error, UpdateEmailVariables>({
    mutationFn: ({ data, etag }) => authService.updateEmail(data, etag),
    onSuccess: (updatedAccount) => {
      queryClient.setQueryData<AccountDto>(CURRENT_USER_QUERY_KEY, updatedAccount);
      void queryClient.invalidateQueries({ queryKey: VERIFICATION_STATUS_QUERY_KEY });
    },
    meta: {
      hideErrorToast: true,
      successMessage: 'Adres e-mail został zweryfikowany i zapisany',
    },
  });
};

export const useStartPhoneNumberChange = () => {
  return useMutation<ChallengeDto, Error, StartPhoneNumberChangeRequest>({
    mutationFn: (data) => authService.startPhoneNumberChange(data),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useUpdatePhoneNumber = () => {
  const queryClient = useQueryClient();
  return useMutation<AccountDto, Error, UpdatePhoneNumberVariables>({
    mutationFn: ({ data, etag }) => authService.updatePhoneNumber(data, etag),
    onSuccess: (updatedAccount) => {
      queryClient.setQueryData<AccountDto>(CURRENT_USER_QUERY_KEY, updatedAccount);
      void queryClient.invalidateQueries({ queryKey: VERIFICATION_STATUS_QUERY_KEY });
    },
    meta: {
      hideErrorToast: true,
      successMessage: 'Numer telefonu został zweryfikowany i zapisany',
    },
  });
};

export const useChangePassword = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, ChangePasswordRequest>({
    mutationFn: (data) => authService.changePassword(data),
    onSuccess: () => {
      queryClient.clear();
    },
    meta: {
      hideErrorToast: true,
      successMessage: 'Hasło zostało zmienione. Zaloguj się ponownie.',
    },
  });
};

export const useStartEmailVerification = () => {
  return useMutation<ChallengeDto, Error, void>({
    mutationFn: () => authService.startEmailVerification(),
    meta: {
      hideErrorToast: true,
    },
  });
};

export const useConfirmEmailVerification = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, ConfirmEmailVerificationRequest>({
    mutationFn: (data) => authService.confirmEmailVerification(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: CURRENT_USER_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: VERIFICATION_STATUS_QUERY_KEY });
    },
    meta: {
      hideErrorToast: true,
      successMessage: 'Adres e-mail został pomyślnie zweryfikowany',
    },
  });
};

export const useDeleteAccount = () => {
  const queryClient = useQueryClient();
  return useMutation<AccountDeletionDto, Error, DeleteAccountRequest>({
    mutationFn: (data) => authService.deleteAccount(data),
    onSuccess: () => {
      queryClient.clear();
    },
    meta: {
      hideErrorToast: true,
      successMessage: 'Zlecono usunięcie konta. Zostałeś wylogowany.',
    },
  });
};
