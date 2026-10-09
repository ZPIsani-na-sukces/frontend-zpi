import React, { useState } from 'react';
import { AuthLayout } from '../../features/auth/components/AuthLayout';
import { ForgotPasswordForm } from '../../features/auth/components/ForgotPasswordForm';
import { useForgotPassword } from '../../hooks/mutations/useAuth';
import type { ForgotPasswordFormValues } from '../../types/auth.types';
import toast from 'react-hot-toast';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSent, setIsSent] = useState(false);
  const forgotPasswordMutation = useForgotPassword();

  const handleForgotPassword = (data: ForgotPasswordFormValues) => {
    forgotPasswordMutation.mutate(data, {
      onSuccess: () => {
        setIsSent(true);
        toast.success('Link do resetu hasła został wysłany');
      },
      onError: () => {
        toast.error('Wystąpił błąd podczas wysyłania linku');
      }
    });
  };

  if (isSent) {
    return (
      <AuthLayout 
        title="Sprawdź swoją skrzynkę" 
        subtitle="Wysłaliśmy link do zresetowania hasła na podany adres e-mail."
      >
        <div className="flex flex-col items-center justify-center gap-6 py-4">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <Button 
            className="w-full"
            onClick={() => navigate('/login')}
          >
            Powrót do logowania
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout 
      title="Odzyskaj hasło" 
      subtitle="Wpisz e-mail powiązany z Twoim kontem"
    >
      <ForgotPasswordForm 
        onSubmit={handleForgotPassword} 
        isLoading={forgotPasswordMutation.isPending}
      />
    </AuthLayout>
  );
};
