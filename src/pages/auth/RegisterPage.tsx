import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AuthLayout,
  RegisterForm,
  PhoneVerificationForm,
  getAuthErrorMessage,
} from '../../features/auth';
import {
  useRegister,
  useConfirmPhoneVerification,
  useStartPhoneVerification,
  useLogin,
} from '../../hooks/mutations/useAuth';
import { tokenStorage } from '../../api/client';
import type {
  RegisterFormValues,
  RegistrationDto,
  LoginFormValues,
} from '../../types/auth.types';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'register' | 'phoneVerification'>('register');
  const [registrationData, setRegistrationData] = useState<RegistrationDto | null>(null);
  const [savedCredentials, setSavedCredentials] = useState<LoginFormValues | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const registerMutation = useRegister();
  const confirmPhoneVerificationMutation = useConfirmPhoneVerification();
  const startPhoneVerificationMutation = useStartPhoneVerification();
  const loginMutation = useLogin();

  const handleRegister = (data: RegisterFormValues) => {
    setErrorMessage(null);
    registerMutation.mutate(data, {
      onSuccess: (result) => {
        setRegistrationData(result);
        setPhoneNumber(data.phoneNumber);
        setSavedCredentials({
          identifier: data.email || data.phoneNumber,
          password: data.password,
        });
        setStep('phoneVerification');
        toast.success('Konto zostało utworzone. Wysłano kod SMS.');
      },
      onError: (error) => {
        const msg = getAuthErrorMessage(error, 'Wystąpił błąd podczas rejestracji.');
        setErrorMessage(msg);
        toast.error(msg);
      },
    });
  };

  const handleConfirmCode = (code: string) => {
    if (!registrationData) return;
    setErrorMessage(null);

    confirmPhoneVerificationMutation.mutate(
      { challengeId: registrationData.phoneChallenge.challengeId, code },
      {
        onSuccess: () => {
          toast.success('Konto zostało pomyślnie aktywowane!');
          if (savedCredentials) {
            loginMutation.mutate(savedCredentials, {
              onSuccess: (response) => {
                tokenStorage.setToken(response.accessToken);
                toast.success('Pomyślnie zalogowano');
                navigate('/');
              },
              onError: () => {
                navigate('/login');
              },
            });
          } else {
            navigate('/login');
          }
        },
        onError: (error) => {
          const msg = getAuthErrorMessage(error, 'Nieprawidłowy kod weryfikacyjny.');
          setErrorMessage(msg);
          toast.error(msg);
        },
      }
    );
  };

  const handleResendCode = () => {
    if (!registrationData) return;
    setErrorMessage(null);

    startPhoneVerificationMutation.mutate(
      { verificationTicket: registrationData.verificationTicket },
      {
        onSuccess: (newChallenge) => {
          setRegistrationData((prev) =>
            prev ? { ...prev, phoneChallenge: newChallenge } : null
          );
          toast.success('Wysłano nowy kod SMS');
        },
        onError: (error) => {
          const msg = getAuthErrorMessage(error, 'Nie udało się wysłać nowego kodu.');
          setErrorMessage(msg);
          toast.error(msg);
        },
      }
    );
  };

  if (step === 'phoneVerification' && registrationData) {
    return (
      <AuthLayout
        title="Weryfikacja numeru telefonu"
        subtitle="Wprowadź kod SMS, aby aktywować konto opiekuna"
      >
        <PhoneVerificationForm
          challengeId={registrationData.phoneChallenge.challengeId}
          resendAfter={registrationData.phoneChallenge.resendAfter}
          phoneNumber={phoneNumber}
          onSubmit={handleConfirmCode}
          onResend={handleResendCode}
          onCancel={() => {
            setStep('register');
            setErrorMessage(null);
          }}
          isLoading={confirmPhoneVerificationMutation.isPending || loginMutation.isPending}
          isResending={startPhoneVerificationMutation.isPending}
          error={errorMessage}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Utwórz konto"
      subtitle="Zarejestruj się jako opiekun"
    >
      <RegisterForm
        onSubmit={handleRegister}
        isLoading={registerMutation.isPending}
        error={errorMessage}
      />
    </AuthLayout>
  );
};
