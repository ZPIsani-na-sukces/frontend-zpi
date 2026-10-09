import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../features/auth/components/AuthLayout';
import { RegisterForm } from '../../features/auth/components/RegisterForm';
import { useRegister } from '../../hooks/mutations/useAuth';
import type { RegisterFormValues } from '../../types/auth.types';
import toast from 'react-hot-toast';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const handleRegister = (data: RegisterFormValues) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Konto zostało utworzone. Możesz się zalogować.');
        navigate('/login');
      },
      onError: () => {
        toast.error('Wystąpił błąd podczas rejestracji');
      }
    });
  };

  return (
    <AuthLayout 
      title="Utwórz konto" 
      subtitle="Zarejestruj się jako opiekun"
    >
      <RegisterForm 
        onSubmit={handleRegister} 
        isLoading={registerMutation.isPending} 
      />
    </AuthLayout>
  );
};
