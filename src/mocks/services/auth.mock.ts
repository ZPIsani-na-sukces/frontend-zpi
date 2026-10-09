import { tokenStorage } from '../../api/client';
import type { SessionDto, LoginFormValues, RegisterFormValues, RegistrationDto, ForgotPasswordFormValues } from '../../types/auth.types';

export const authMockService = {
  login: async (credentials: LoginFormValues): Promise<SessionDto> => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (credentials.identifier === 'test@test.com' && credentials.password === 'password') {
      const session: SessionDto = {
        accessToken: 'mock-access-token',
        accessTokenExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
        refreshToken: 'mock-refresh-token',
        refreshTokenExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        user: {
          id: 'usr-123',
          email: 'test@test.com',
          firstName: 'Jan',
          lastName: 'Kowalski',
          status: 'active',
          createdAt: new Date().toISOString(),
        },
      };
      tokenStorage.setToken(session.accessToken);
      return session;
    }

    throw new Error('Invalid credentials');
  },

  register: async (data: RegisterFormValues): Promise<RegistrationDto> => {
    void data;
    await new Promise((resolve) => setTimeout(resolve, 800));
    return {
      userId: 'mock-user-id',
      status: 'active',
    };
  },

  forgotPassword: async (data: ForgotPasswordFormValues): Promise<void> => {
    void data;
    await new Promise((resolve) => setTimeout(resolve, 800));
  },
};



