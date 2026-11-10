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

  getVerificationStatus: (): Promise<AccountVerificationStatusDto> => {
    return env.USE_MOCKS
      ? authMockService.getVerificationStatus()
      : authApi.getVerificationStatus();
  },

  updateProfile: (
    data: UpdateProfileRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    return env.USE_MOCKS
      ? authMockService.updateProfile(data, etag)
      : authApi.updateProfile(data, etag);
  },

  startEmailChange: (data: StartEmailChangeRequest): Promise<ChallengeDto> => {
    return env.USE_MOCKS
      ? authMockService.startEmailChange(data)
      : authApi.startEmailChange(data);
  },

  updateEmail: (
    data: UpdateEmailRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    return env.USE_MOCKS
      ? authMockService.updateEmail(data, etag)
      : authApi.updateEmail(data, etag);
  },

  startPhoneNumberChange: (
    data: StartPhoneNumberChangeRequest
  ): Promise<ChallengeDto> => {
    return env.USE_MOCKS
      ? authMockService.startPhoneNumberChange(data)
      : authApi.startPhoneNumberChange(data);
  },

  updatePhoneNumber: (
    data: UpdatePhoneNumberRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    return env.USE_MOCKS
      ? authMockService.updatePhoneNumber(data, etag)
      : authApi.updatePhoneNumber(data, etag);
  },

  changePassword: (data: ChangePasswordRequest): Promise<void> => {
    return env.USE_MOCKS
      ? authMockService.changePassword(data)
      : authApi.changePassword(data);
  },

  startEmailVerification: (): Promise<ChallengeDto> => {
    return env.USE_MOCKS
      ? authMockService.startEmailVerification()
      : authApi.startEmailVerification();
  },

  confirmEmailVerification: (
    data: ConfirmEmailVerificationRequest
  ): Promise<void> => {
    return env.USE_MOCKS
      ? authMockService.confirmEmailVerification(data)
      : authApi.confirmEmailVerification(data);
  },

  deleteAccount: (data: DeleteAccountRequest): Promise<AccountDeletionDto> => {
    return env.USE_MOCKS
      ? authMockService.deleteAccount(data)
      : authApi.deleteAccount(data);
  },
};
