import { useMutation } from '@tanstack/react-query';
import { authService } from '../../services/auth.service';
import type { SessionDto, LoginFormValues, RegisterFormValues, RegistrationDto, ForgotPasswordFormValues } from '../../types/auth.types';

export const useLogin = () => {
  return useMutation<SessionDto, Error, LoginFormValues>({
    mutationFn: (credentials) => authService.login(credentials),
  });
};

export const useRegister = () => {
  return useMutation<RegistrationDto, Error, RegisterFormValues>({
    mutationFn: (data) => authService.register(data),
  });
};

export const useForgotPassword = () => {
  return useMutation<void, Error, ForgotPasswordFormValues>({
    mutationFn: (data) => authService.forgotPassword(data),
  });
};
