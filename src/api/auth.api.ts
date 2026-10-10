import { apiClient, tokenStorage } from './client';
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
};
