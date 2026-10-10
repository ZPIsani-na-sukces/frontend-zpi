import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AuthLayout,
  ForgotPasswordRequestForm,
  ForgotPasswordResetForm,
  getAuthErrorMessage,
} from '../../features/auth';
import {
  useRequestPasswordReset,
  useResetPassword,
} from '../../hooks/mutations/useAuth';
import type { ChallengeDto, RequestPasswordResetRequest } from '../../types/auth.types';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'request' | 'reset'>('request');
  const [challenge, setChallenge] = useState<ChallengeDto | null>(null);
  const [requestData, setRequestData] = useState<RequestPasswordResetRequest | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const requestPasswordResetMutation = useRequestPasswordReset();
  const resetPasswordMutation = useResetPassword();

  const handleRequestCode = (data: RequestPasswordResetRequest) => {
    setErrorMessage(null);
    requestPasswordResetMutation.mutate(data, {
      onSuccess: (result) => {
        setChallenge(result);
        setRequestData(data);
        setStep('reset');
        toast.success(
          data.channel === 'sms'
            ? 'Wysłano kod SMS na Twój telefon'
            : 'Wysłano kod na Twój adres e-mail'
        );
      },
      onError: (error) => {
        const msg = getAuthErrorMessage(
          error,
          'Wystąpił błąd podczas wysyłania kodu weryfikacyjnego.'
        );
        setErrorMessage(msg);
        toast.error(msg);
      },
    });
  };

  const handleResetPassword = (data: { code: string; newPassword: string }) => {
    if (!challenge) return;
    setErrorMessage(null);

    resetPasswordMutation.mutate(
      {
        challengeId: challenge.challengeId,
        code: data.code,
        newPassword: data.newPassword,
      },
      {
        onSuccess: () => {
          toast.success('Hasło zostało zmienione. Możesz się zalogować.');
          navigate('/login');
        },
        onError: (error) => {
          const msg = getAuthErrorMessage(
            error,
            'Nieprawidłowy kod weryfikacyjny lub nie udało się zmienić hasła.'
          );
          setErrorMessage(msg);
          toast.error(msg);
        },
      }
    );
  };

  const handleResendCode = () => {
    if (!requestData) return;
    setErrorMessage(null);

    requestPasswordResetMutation.mutate(requestData, {
      onSuccess: (newChallenge) => {
        setChallenge(newChallenge);
        toast.success('Wysłano nowy kod weryfikacyjny');
      },
      onError: (error) => {
        const msg = getAuthErrorMessage(
          error,
          'Nie udało się wysłać nowego kodu weryfikacyjnego.'
        );
        setErrorMessage(msg);
        toast.error(msg);
      },
    });
  };

  if (step === 'reset' && challenge && requestData) {
    return (
      <AuthLayout
        title="Ustaw nowe hasło"
        subtitle={
          requestData.channel === 'sms'
            ? 'Wprowadź kod z SMS i ustaw nowe hasło'
            : 'Wprowadź kod z e-mail i ustaw nowe hasło'
        }
      >
        <ForgotPasswordResetForm
          channel={requestData.channel}
          resendAfter={challenge.resendAfter}
          onSubmit={handleResetPassword}
          onResend={handleResendCode}
          onBack={() => {
            setStep('request');
            setErrorMessage(null);
          }}
          isLoading={resetPasswordMutation.isPending}
          isResending={requestPasswordResetMutation.isPending}
          error={errorMessage}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Odzyskaj hasło"
      subtitle="Wybierz metodę weryfikacji i podaj swoje dane"
    >
      <ForgotPasswordRequestForm
        onSubmit={handleRequestCode}
        isLoading={requestPasswordResetMutation.isPending}
        error={errorMessage}
      />
    </AuthLayout>
  );
};
