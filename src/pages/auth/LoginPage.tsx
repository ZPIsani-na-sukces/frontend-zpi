import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../features/auth/components/AuthLayout';
import { LoginForm } from '../../features/auth/components/LoginForm';
import { useLogin } from '../../hooks/mutations/useAuth';
import type { LoginFormValues } from '../../types/auth.types';
import toast from 'react-hot-toast';

import { tokenStorage } from '../../api/client';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const handleLogin = (data: LoginFormValues) => {
    loginMutation.mutate(data, {
      onSuccess: (response) => {
        tokenStorage.setToken(response.accessToken);
        toast.success('Pomyślnie zalogowano');
        navigate('/');
      },
      onError: () => {
        toast.error('Nieprawidłowy e-mail lub hasło');
      }
    });
  };

  return (
    <AuthLayout 
      title="Witaj z powrotem" 
      subtitle="Zaloguj się do swojego konta opiekuna"
    >
      <LoginForm 
        onSubmit={handleLogin} 
        isLoading={loginMutation.isPending}
      />
    </AuthLayout>
  );
};
