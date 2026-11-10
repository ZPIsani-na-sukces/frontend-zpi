import { ApiError, tokenStorage } from '../../api/client';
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
} from '../../types/auth.types';

let pendingMockEmailChange: string | null = null;
let pendingMockPhoneChange: string | null = null;

const mockUser: AccountDto = {
  userId: 'usr-123',
  id: 'usr-123',
  role: 'caretaker',
  firstName: 'Jan',
  lastName: 'Kowalski',
  email: 'test@test.com',
  phoneNumber: '+48123456789',
  phoneVerified: true,
  emailVerified: true,
  status: 'active',
  version: 1,
};

export const authMockService = {
  login: async (credentials: LoginFormValues): Promise<SessionDto> => {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (
      (credentials.identifier === 'test@test.com' || credentials.identifier === '+48123456789') &&
      credentials.password === 'password123'
    ) {
      const session: SessionDto = {
        accessToken: 'mock-access-token',
        accessTokenExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        refreshToken: null,
        refreshTokenExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        user: mockUser,
      };
      tokenStorage.setToken(session.accessToken);
      return session;
    }

    throw new Error('Invalid credentials');
  },

  register: async (_data: RegisterFormValues): Promise<RegistrationDto> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      userId: 'mock-user-id',
      status: 'pendingPhoneVerification',
      verificationTicket: 'mock-verification-ticket',
      ticketExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      phoneChallenge: {
        challengeId: 'mock-phone-challenge-id',
        channel: 'sms',
        expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
        resendAfter: new Date(Date.now() + 60 * 1000).toISOString(),
      },
    };
  },

  confirmPhoneVerification: async (_data: ConfirmPhoneVerificationRequest): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },

  startPhoneVerification: async (_data: StartPhoneVerificationRequest): Promise<ChallengeDto> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      challengeId: 'mock-resend-challenge-id',
      channel: 'sms',
      expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      resendAfter: new Date(Date.now() + 60 * 1000).toISOString(),
    };
  },

  requestPasswordReset: async (data: RequestPasswordResetRequest): Promise<ChallengeDto> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      challengeId: 'mock-reset-challenge-id',
      channel: data.channel,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      resendAfter: new Date(Date.now() + 60 * 1000).toISOString(),
    };
  },

  verifyPasswordResetCode: async (_data: VerifyPasswordResetCodeRequest): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },

  resetPassword: async (_data: ResetPasswordRequest): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
  },

  logout: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    tokenStorage.setToken(null);
  },

  getMe: async (): Promise<AccountDto> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { ...mockUser };
  },

  getVerificationStatus: async (): Promise<AccountVerificationStatusDto> => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return {
      phoneVerified: mockUser.phoneVerified,
      emailVerified: mockUser.emailVerified,
    };
  },

  updateProfile: async (
    data: UpdateProfileRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const parsedVersion = Number(String(etag).replace(/"/g, ''));
    if (parsedVersion !== mockUser.version) {
      throw new ApiError(412, 'Zasób został zmodyfikowany. Odśwież dane i spróbuj ponownie.', {
        code: 'versionMismatch',
      });
    }
    mockUser.firstName = data.firstName.trim();
    mockUser.lastName = data.lastName.trim();
    mockUser.version += 1;
    return { ...mockUser };
  },

  startEmailChange: async (
    data: StartEmailChangeRequest
  ): Promise<ChallengeDto> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    pendingMockEmailChange = data.email.trim();
    return {
      challengeId: 'mock-email-change-challenge-id',
      channel: 'email',
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      resendAfter: new Date(Date.now() + 60 * 1000).toISOString(),
    };
  },

  updateEmail: async (
    data: UpdateEmailRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const parsedVersion = Number(String(etag).replace(/"/g, ''));
    if (parsedVersion !== mockUser.version) {
      throw new ApiError(412, 'Zasób został zmodyfikowany. Odśwież dane i spróbuj ponownie.', {
        code: 'versionMismatch',
      });
    }
    if (!data.code.trim() || !pendingMockEmailChange) {
      throw new ApiError(400, 'Nieprawidłowy lub wygasły kod weryfikacyjny.', {
        code: 'invalidCode',
      });
    }
    mockUser.email = pendingMockEmailChange;
    mockUser.emailVerified = true;
    mockUser.version += 1;
    pendingMockEmailChange = null;
    return { ...mockUser };
  },

  startPhoneNumberChange: async (
    data: StartPhoneNumberChangeRequest
  ): Promise<ChallengeDto> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    pendingMockPhoneChange = data.phoneNumber.trim();
    return {
      challengeId: 'mock-phone-change-challenge-id',
      channel: 'sms',
      expiresAt: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
      resendAfter: new Date(Date.now() + 60 * 1000).toISOString(),
    };
  },

  updatePhoneNumber: async (
    data: UpdatePhoneNumberRequest,
    etag: string | number
  ): Promise<AccountDto> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const parsedVersion = Number(String(etag).replace(/"/g, ''));
    if (parsedVersion !== mockUser.version) {
      throw new ApiError(412, 'Zasób został zmodyfikowany. Odśwież dane i spróbuj ponownie.', {
        code: 'versionMismatch',
      });
    }
    if (!/^\d{6}$/.test(data.code) || !pendingMockPhoneChange) {
      throw new ApiError(400, 'Nieprawidłowy lub wygasły kod weryfikacyjny.', {
        code: 'invalidCode',
      });
    }
    mockUser.phoneNumber = pendingMockPhoneChange;
    mockUser.phoneVerified = true;
    mockUser.version += 1;
    pendingMockPhoneChange = null;
    return { ...mockUser };
  },

  changePassword: async (data: ChangePasswordRequest): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    if (data.currentPassword !== 'password123') {
      throw new ApiError(401, 'Nieprawidłowe obecne hasło.', {
        code: 'invalidCredentials',
      });
    }
    tokenStorage.setToken(null);
  },

  startEmailVerification: async (): Promise<ChallengeDto> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      challengeId: 'mock-email-challenge-id',
      channel: 'email',
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      resendAfter: new Date(Date.now() + 60 * 1000).toISOString(),
    };
  },

  confirmEmailVerification: async (
    data: ConfirmEmailVerificationRequest
  ): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 400));
    if (!data.code.trim()) {
      throw new ApiError(400, 'Nieprawidłowy lub wygasły kod weryfikacyjny.', {
        code: 'invalidCode',
      });
    }
    mockUser.emailVerified = true;
    mockUser.version += 1;
  },

  deleteAccount: async (data: DeleteAccountRequest): Promise<AccountDeletionDto> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (data.password !== 'password123') {
      throw new ApiError(401, 'Nieprawidłowe hasło.', {
        code: 'invalidCredentials',
      });
    }
    mockUser.status = 'pendingDeletion';
    tokenStorage.setToken(null);
    return {
      deletionScheduledAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    };
  },
};
