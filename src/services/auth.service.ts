import { env } from '../config/env';
import { authApi } from '../api/auth.api';
import { authMockService } from '../mocks/services/auth.mock';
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

export const authService = {
  login: (credentials: LoginFormValues): Promise<SessionDto> => {
    return env.USE_MOCKS ? authMockService.login(credentials) : authApi.login(credentials);
  },

  register: (data: RegisterFormValues): Promise<RegistrationDto> => {
    return env.USE_MOCKS ? authMockService.register(data) : authApi.register(data);
  },

  confirmPhoneVerification: (data: ConfirmPhoneVerificationRequest): Promise<void> => {
    return env.USE_MOCKS
      ? authMockService.confirmPhoneVerification(data)
      : authApi.confirmPhoneVerification(data);
  },

  startPhoneVerification: (data: StartPhoneVerificationRequest): Promise<ChallengeDto> => {
    return env.USE_MOCKS
      ? authMockService.startPhoneVerification(data)
      : authApi.startPhoneVerification(data);
  },

  requestPasswordReset: (data: RequestPasswordResetRequest): Promise<ChallengeDto> => {
    return env.USE_MOCKS
      ? authMockService.requestPasswordReset(data)
      : authApi.requestPasswordReset(data);
  },

  verifyPasswordResetCode: (data: VerifyPasswordResetCodeRequest): Promise<void> => {
    return env.USE_MOCKS
      ? authMockService.verifyPasswordResetCode(data)
      : authApi.verifyPasswordResetCode(data);
  },

  resetPassword: (data: ResetPasswordRequest): Promise<void> => {
    return env.USE_MOCKS ? authMockService.resetPassword(data) : authApi.resetPassword(data);
  },

  logout: (): Promise<void> => {
    return env.USE_MOCKS ? authMockService.logout() : authApi.logout();
  },

  getMe: (): Promise<AccountDto> => {
    return env.USE_MOCKS ? authMockService.getMe() : authApi.getMe();
  },
};
