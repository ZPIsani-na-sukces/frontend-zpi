import { env } from '../config/env';
import { authApi } from '../api/auth.api';
import { authMockService } from '../mocks/services/auth.mock';
import type { SessionDto, LoginFormValues, RegisterFormValues, RegistrationDto, ForgotPasswordFormValues } from '../types/auth.types';

export const authService = {
  login: (credentials: LoginFormValues): Promise<SessionDto> => {
    return env.USE_MOCKS ? authMockService.login(credentials) : authApi.login(credentials);
  },

  register: (data: RegisterFormValues): Promise<RegistrationDto> => {
    return env.USE_MOCKS ? authMockService.register(data) : authApi.register(data);
  },

  forgotPassword: (data: ForgotPasswordFormValues): Promise<void> => {
    return env.USE_MOCKS ? authMockService.forgotPassword(data) : authApi.forgotPassword(data);
  },
};
