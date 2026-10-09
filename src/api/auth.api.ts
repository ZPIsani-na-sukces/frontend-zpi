import { apiClient, tokenStorage } from './client';
import type { SessionDto, LoginFormValues, RegisterFormValues, RegistrationDto, ForgotPasswordFormValues } from '../types/auth.types';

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
      role: 'caretaker',
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      email: data.email,
      password: data.password,
    });
  },

  forgotPassword: async (data: ForgotPasswordFormValues): Promise<void> => {
    return apiClient.post('/auth/password-reset-requests', {
      channel: 'Email',
      identifier: data.email,
    });
  },
};

