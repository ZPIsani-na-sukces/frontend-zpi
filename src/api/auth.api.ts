import { apiClient, formatEtag, tokenStorage } from './client';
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
  AccountDto,
  ChallengeDto,
  UpdateProfileRequest,
  StartEmailChangeRequest,
  UpdateEmailRequest,
  StartPhoneNumberChangeRequest,
  UpdatePhoneNumberRequest,
  ChangePasswordRequest,
  AccountVerificationStatusDto,
  ConfirmEmailVerificationRequest,
  DeleteAccountRequest,
  AccountDeletionDto,
} from '../types/auth.types';

export const authApi = {
  login: async (credentials: LoginFormValues): Promise<SessionDto> => {
    const session = await apiClient.post<SessionDto>('/auth/login', {
      identifier: credentials.identifier,
      password: credentials.password,
      clientType: 'web',
    });
    tokenStorage.setToken(session.accessToken);
    return session;
  },

  register: async (data: RegisterFormValues): Promise<RegistrationDto> => {
    return apiClient.post<RegistrationDto>('/auth/registrations', {
      role: data.role ?? 'caretaker',
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      email: data.email ?? null,
      password: data.password,
    });
  },

  confirmPhoneVerification: async (data: ConfirmPhoneVerificationRequest): Promise<void> => {
    return apiClient.post<void>('/auth/phone-verifications/confirm', {
      challengeId: data.challengeId,
      code: data.code,
    });
  },

  startPhoneVerification: async (data: StartPhoneVerificationRequest): Promise<ChallengeDto> => {
    return apiClient.post<ChallengeDto>('/auth/phone-verifications', {
      verificationTicket: data.verificationTicket,
    });
  },

  requestPasswordReset: async (data: RequestPasswordResetRequest): Promise<ChallengeDto> => {
    return apiClient.post<ChallengeDto>('/auth/password-reset-requests', {
      channel: data.channel,
      identifier: data.identifier,
    });
  },

  verifyPasswordResetCode: async (data: VerifyPasswordResetCodeRequest): Promise<void> => {
    return apiClient.post<void>('/auth/password-resets/verify', {
      challengeId: data.challengeId,
      code: data.code,
    });
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<void> => {
    return apiClient.post<void>('/auth/password-resets', {
      challengeId: data.challengeId,
      code: data.code,
      newPassword: data.newPassword,
    });
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post<void>('/auth/logout');
    } finally {
      tokenStorage.setToken(null);
    }
  },

  getMe: async (): Promise<AccountDto> => {
    return apiClient.get<AccountDto>('/me');
  },

  getVerificationStatus: async (): Promise<AccountVerificationStatusDto> => {
    return apiClient.get<AccountVerificationStatusDto>('/me/verification-status');
  },

  updateProfile: async (
    data: UpdateProfileRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    return apiClient.put<AccountDto, UpdateProfileRequest>('/me/profile', data, {
      headers: {
        'If-Match': formatEtag(etag),
      },
    });
  },

  startEmailChange: async (
    data: StartEmailChangeRequest
  ): Promise<ChallengeDto> => {
    return apiClient.post<ChallengeDto, StartEmailChangeRequest>(
      '/me/profile/email/change-requests',
      data
    );
  },

  updateEmail: async (
    data: UpdateEmailRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    return apiClient.put<AccountDto, UpdateEmailRequest>(
      '/me/profile/email',
      data,
      {
        headers: {
          'If-Match': formatEtag(etag),
        },
      }
    );
  },

  startPhoneNumberChange: async (
    data: StartPhoneNumberChangeRequest
  ): Promise<ChallengeDto> => {
    return apiClient.post<ChallengeDto, StartPhoneNumberChangeRequest>(
      '/me/profile/phone-number/change-requests',
      data
    );
  },

  updatePhoneNumber: async (
    data: UpdatePhoneNumberRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    return apiClient.put<AccountDto, UpdatePhoneNumberRequest>(
      '/me/profile/phone-number',
      data,
      {
        headers: {
          'If-Match': formatEtag(etag),
        },
      }
    );
  },

  changePassword: async (data: ChangePasswordRequest): Promise<void> => {
    await apiClient.put<void, ChangePasswordRequest>('/auth/password', data);
    tokenStorage.setToken(null);
  },

  startEmailVerification: async (): Promise<ChallengeDto> => {
    return apiClient.post<ChallengeDto>('/auth/email-verifications');
  },

  confirmEmailVerification: async (
    data: ConfirmEmailVerificationRequest
  ): Promise<void> => {
    return apiClient.post<void, ConfirmEmailVerificationRequest>(
      '/auth/email-verifications/confirm',
      data
    );
  },

  deleteAccount: async (data: DeleteAccountRequest): Promise<AccountDeletionDto> => {
    const result = await apiClient.delete<AccountDeletionDto>('/me', {
      body: data,
    });
    tokenStorage.setToken(null);
    return result;
  },
};
