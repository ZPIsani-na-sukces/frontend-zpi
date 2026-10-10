import { tokenStorage } from '../../api/client';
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
} from '../../types/auth.types';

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
    return mockUser;
  },
};
