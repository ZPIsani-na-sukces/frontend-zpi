import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  AuthLayout,
  LoginForm,
  PhoneVerificationForm,
  getAuthErrorMessage,
} from '../../features/auth';
import {
  useLogin,
  useStartPhoneVerification,
  useConfirmPhoneVerification,
} from '../../hooks/mutations/useAuth';
import { tokenStorage } from '../../api/client';
import { ApiError } from '../../api/apiError';
import type { LoginFormValues, ChallengeDto } from '../../types/auth.types';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'login' | 'phoneVerification'>('login');
  const [verificationTicket, setVerificationTicket] = useState<string | null>(null);
  const [challenge, setChallenge] = useState<ChallengeDto | null>(null);
  const [savedCredentials, setSavedCredentials] = useState<LoginFormValues | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loginMutation = useLogin();
  const startPhoneVerificationMutation = useStartPhoneVerification();
  const confirmPhoneVerificationMutation = useConfirmPhoneVerification();

  const handleLogin = (credentials: LoginFormValues) => {
    setErrorMessage(null);
    loginMutation.mutate(credentials, {
      onSuccess: (response) => {
        tokenStorage.setToken(response.accessToken);
        toast.success('Pomyślnie zalogowano');
        navigate('/');
      },
      onError: (error) => {
        if (
          error instanceof ApiError &&
          (error.code === 'phoneVerificationRequired' ||
            (error.status === 403 && Boolean(error.verificationTicket)))
        ) {
          const ticket = error.verificationTicket || '';
          setVerificationTicket(ticket);
          setSavedCredentials(credentials);

          if (ticket) {
            startPhoneVerificationMutation.mutate(
              { verificationTicket: ticket },
              {
                onSuccess: (newChallenge) => {
                  setChallenge(newChallenge);
                  setStep('phoneVerification');
                  toast('Wymagana weryfikacja konta. Wysłano kod SMS.', { icon: '📱' });
                },
                onError: (startError) => {
                  const msg = getAuthErrorMessage(
                    startError,
                    'Nie udało się wysłać kodu weryfikacyjnego SMS.'
                  );
                  setErrorMessage(msg);
                  toast.error(msg);
                },
              }
            );
          }
          return;
        }

        const msg = getAuthErrorMessage(error, 'Nieprawidłowy e-mail/telefon lub hasło.');
        setErrorMessage(msg);
        toast.error(msg);
      },
    });
  };

  const handleConfirmCode = (code: string) => {
    if (!challenge) return;
    setErrorMessage(null);

    confirmPhoneVerificationMutation.mutate(
      { challengeId: challenge.challengeId, code },
      {
        onSuccess: () => {
          toast.success('Numer telefonu zweryfikowany pomyślnie!');
          if (savedCredentials) {
            loginMutation.mutate(savedCredentials, {
              onSuccess: (response) => {
                tokenStorage.setToken(response.accessToken);
                toast.success('Pomyślnie zalogowano');
                navigate('/');
              },
              onError: () => {
                setStep('login');
              },
            });
          } else {
            setStep('login');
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
    if (!verificationTicket) return;
    setErrorMessage(null);

    startPhoneVerificationMutation.mutate(
      { verificationTicket },
      {
        onSuccess: (newChallenge) => {
          setChallenge(newChallenge);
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

  if (step === 'phoneVerification' && challenge) {
    return (
      <AuthLayout
        title="Weryfikacja numeru telefonu"
        subtitle="Dokończ weryfikację konta, aby się zalogować"
      >
        <PhoneVerificationForm
          challengeId={challenge.challengeId}
          resendAfter={challenge.resendAfter}
          onSubmit={handleConfirmCode}
          onResend={handleResendCode}
          onCancel={() => {
            setStep('login');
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
      title="Witaj z powrotem"
      subtitle="Zaloguj się do swojego konta opiekuna"
    >
      <LoginForm
        onSubmit={handleLogin}
        isLoading={loginMutation.isPending || startPhoneVerificationMutation.isPending}
        error={errorMessage}
      />
    </AuthLayout>
  );
};
