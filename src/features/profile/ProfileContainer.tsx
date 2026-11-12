import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHeader } from '../../components/ui/PageHeader';
import { Spinner } from '../../components/ui/Spinner';
import { ErrorState } from '../../components/ui/ErrorState';
import { useCurrentUser, useVerificationStatus } from '../../hooks/queries/useCurrentUser';
import {
  useUpdateProfile,
  useStartEmailChange,
  useUpdateEmail,
  useStartPhoneNumberChange,
  useUpdatePhoneNumber,
  useChangePassword,
  useStartEmailVerification,
  useConfirmEmailVerification,
  useDeleteAccount,
} from '../../hooks/mutations/useAuth';
import { ApiError } from '../../api/client';
import { getAuthErrorMessage } from '../auth/utils/authUtils';
import {
  ProfilePersonalDataCard,
  type PersonalDataFormValues,
} from './components/ProfilePersonalDataCard';
import { EmailVerificationModal } from './components/EmailVerificationModal';
import { PhoneVerificationModal } from './components/PhoneVerificationModal';
import { ProfilePasswordCard } from './components/ProfilePasswordCard';
import { ProfileDangerZoneCard } from './components/ProfileDangerZoneCard';
import { DeleteAccountModal } from './components/DeleteAccountModal';
import type {
  ChallengeDto,
  ChangePasswordRequest,
} from '../../types/auth.types';

export function ProfileContainer() {
  const navigate = useNavigate();

  const {
    data: account,
    isLoading,
    isError,
    refetch,
  } = useCurrentUser();

  const { data: verificationStatus } = useVerificationStatus();

  const updateProfile = useUpdateProfile();
  const startEmailChange = useStartEmailChange();
  const updateEmail = useUpdateEmail();
  const startPhoneNumberChange = useStartPhoneNumberChange();
  const updatePhoneNumber = useUpdatePhoneNumber();
  const changePassword = useChangePassword();
  const startEmailVerification = useStartEmailVerification();
  const confirmEmailVerification = useConfirmEmailVerification();
  const deleteAccount = useDeleteAccount();

  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [emailStartError, setEmailStartError] = useState<string | null>(null);
  const [emailModalError, setEmailModalError] = useState<string | null>(null);
  const [phoneModalError, setPhoneModalError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const [emailChallenge, setEmailChallenge] = useState<ChallengeDto | null>(null);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [phoneChallenge, setPhoneChallenge] = useState<ChallengeDto | null>(null);
  const [pendingPhoneNumber, setPendingPhoneNumber] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  if (isLoading) {
    return (
      <PageLayout>
        <div className="flex justify-center p-10">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (isError || !account) {
    return (
      <PageLayout>
        <PageHeader
          title="Konto i bezpieczeństwo"
          description="Zarządzaj swoimi danymi osobowymi oraz hasłem dostępu."
        />
        <ErrorState
          description="Nie udało się pobrać danych profilu z serwera."
          onRetry={() => void refetch()}
          className="py-10"
        />
      </PageLayout>
    );
  }

  const phoneVerified = verificationStatus?.phoneVerified ?? account.phoneVerified;
  const emailVerified = verificationStatus?.emailVerified ?? account.emailVerified;
  const isSavingPersonalData =
    updateProfile.isPending ||
    startEmailChange.isPending ||
    startPhoneNumberChange.isPending;

  const handleSaveProfile = async (data: PersonalDataFormValues) => {
    setProfileError(null);
    let currentVersion = account.version;

    const namesChanged =
      data.firstName !== account.firstName || data.lastName !== account.lastName;
    const emailChanged = data.email !== (account.email ?? '');
    const phoneChanged = data.phoneNumber !== account.phoneNumber;

    try {
      if (namesChanged) {
        const updated = await updateProfile.mutateAsync({
          data: { firstName: data.firstName, lastName: data.lastName },
          etag: currentVersion,
        });
        currentVersion = updated.version;
        toast.success('Dane osobowe zostały zapisane');
      }

      if (emailChanged) {
        setEmailModalError(null);
        const challenge = await startEmailChange.mutateAsync({
          email: data.email,
        });
        setPendingEmail(data.email);
        setEmailChallenge(challenge);
      }

      if (phoneChanged) {
        setPhoneModalError(null);
        const challenge = await startPhoneNumberChange.mutateAsync({
          phoneNumber: data.phoneNumber,
        });
        setPendingPhoneNumber(data.phoneNumber);
        setPhoneChallenge(challenge);
      }
    } catch (error) {
      if (error instanceof ApiError && error.status === 412) {
        void refetch();
      }
      setProfileError(
        getAuthErrorMessage(error, 'Nie udało się zapisać zmian profilu.')
      );
    }
  };

  const handleResendPhoneChangeCode = () => {
    if (!pendingPhoneNumber) return;
    setPhoneModalError(null);
    startPhoneNumberChange.mutate(
      { phoneNumber: pendingPhoneNumber },
      {
        onSuccess: (challenge) => {
          setPhoneChallenge(challenge);
        },
        onError: (error) => {
          setPhoneModalError(
            getAuthErrorMessage(error, 'Nie udało się ponownie wysłać kodu SMS.')
          );
        },
      }
    );
  };

  const handleConfirmPhoneChange = (code: string) => {
    if (!phoneChallenge) return;
    setPhoneModalError(null);
    updatePhoneNumber.mutate(
      {
        data: {
          challengeId: phoneChallenge.challengeId,
          code,
        },
        etag: account.version,
      },
      {
        onSuccess: () => {
          setPhoneChallenge(null);
          setPendingPhoneNumber(null);
        },
        onError: (error) => {
          if (error instanceof ApiError && error.status === 412) {
            void refetch();
          }
          setPhoneModalError(
            getAuthErrorMessage(error, 'Nie udało się zweryfikować kodu SMS.')
          );
        },
      }
    );
  };

  const handleChangePassword = (data: ChangePasswordRequest) => {
    setPasswordError(null);
    changePassword.mutate(data, {
      onSuccess: () => {
        navigate('/login', { replace: true });
      },
      onError: (error) => {
        if (error instanceof ApiError && error.code === 'invalidCredentials') {
          setPasswordError('Wprowadzone obecne hasło jest nieprawidłowe.');
          return;
        }
        setPasswordError(
          getAuthErrorMessage(error, 'Nie udało się zmienić hasła.')
        );
      },
    });
  };

  const handleStartEmailVerification = () => {
    setEmailStartError(null);
    setEmailModalError(null);
    setPendingEmail(null);
    startEmailVerification.mutate(undefined, {
      onSuccess: (challenge) => {
        setEmailChallenge(challenge);
      },
      onError: (error) => {
        setEmailStartError(
          getAuthErrorMessage(error, 'Nie udało się wysłać kodu weryfikacyjnego na e-mail.')
        );
      },
    });
  };

  const handleResendEmailVerification = () => {
    setEmailModalError(null);
    if (pendingEmail) {
      startEmailChange.mutate(
        { email: pendingEmail },
        {
          onSuccess: (challenge) => {
            setEmailChallenge(challenge);
          },
          onError: (error) => {
            setEmailModalError(
              getAuthErrorMessage(error, 'Nie udało się ponownie wysłać kodu.')
            );
          },
        }
      );
      return;
    }

    startEmailVerification.mutate(undefined, {
      onSuccess: (challenge) => {
        setEmailChallenge(challenge);
      },
      onError: (error) => {
        setEmailModalError(
          getAuthErrorMessage(error, 'Nie udało się ponownie wysłać kodu.')
        );
      },
    });
  };

  const handleConfirmEmailVerification = (code: string) => {
    if (!emailChallenge) return;
    setEmailModalError(null);

    if (pendingEmail) {
      updateEmail.mutate(
        {
          data: {
            challengeId: emailChallenge.challengeId,
            code,
          },
          etag: account.version,
        },
        {
          onSuccess: () => {
            setEmailChallenge(null);
            setPendingEmail(null);
          },
          onError: (error) => {
            if (error instanceof ApiError && error.status === 412) {
              void refetch();
            }
            setEmailModalError(
              getAuthErrorMessage(error, 'Nie udało się zweryfikować kodu.')
            );
          },
        }
      );
      return;
    }

    confirmEmailVerification.mutate(
      {
        challengeId: emailChallenge.challengeId,
        code,
      },
      {
        onSuccess: () => {
          setEmailChallenge(null);
        },
        onError: (error) => {
          setEmailModalError(
            getAuthErrorMessage(error, 'Nie udało się zweryfikować kodu.')
          );
        },
      }
    );
  };

  const handleConfirmDeleteAccount = (password: string) => {
    setDeleteError(null);
    deleteAccount.mutate(
      { password },
      {
        onSuccess: () => {
          setIsDeleteModalOpen(false);
          navigate('/login', { replace: true });
        },
        onError: (error) => {
          if (error instanceof ApiError && error.code === 'invalidCredentials') {
            setDeleteError('Wprowadzone hasło jest nieprawidłowe.');
            return;
          }
          setDeleteError(
            getAuthErrorMessage(error, 'Nie udało się usunąć konta.')
          );
        },
      }
    );
  };

  return (
    <PageLayout>
      <PageHeader
        title="Konto i bezpieczeństwo"
        description="Zarządzaj swoimi danymi osobowymi oraz hasłem dostępu."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
        <ProfilePersonalDataCard
          key={account.version}
          account={account}
          phoneVerified={phoneVerified}
          emailVerified={emailVerified}
          isSaving={isSavingPersonalData}
          isStartingEmailVerification={startEmailVerification.isPending}
          errorMessage={profileError}
          emailErrorMessage={emailStartError}
          onSave={(values) => void handleSaveProfile(values)}
          onStartEmailVerification={handleStartEmailVerification}
        />

        <ProfilePasswordCard
          isChanging={changePassword.isPending}
          errorMessage={passwordError}
          onChangePassword={handleChangePassword}
        />
      </div>

      <div className="mt-4 sm:mt-6">
        <ProfileDangerZoneCard
          onOpenDeleteModal={() => {
            setDeleteError(null);
            setIsDeleteModalOpen(true);
          }}
        />
      </div>

      <PhoneVerificationModal
        key={phoneChallenge ? `phone-${phoneChallenge.resendAfter}` : 'phone-closed'}
        isOpen={Boolean(phoneChallenge)}
        phoneNumber={pendingPhoneNumber}
        resendAfter={phoneChallenge?.resendAfter}
        isConfirming={updatePhoneNumber.isPending}
        isResending={startPhoneNumberChange.isPending}
        errorMessage={phoneModalError}
        onClose={() => {
          setPhoneChallenge(null);
          setPendingPhoneNumber(null);
        }}
        onConfirm={handleConfirmPhoneChange}
        onResend={handleResendPhoneChangeCode}
      />

      <EmailVerificationModal
        key={emailChallenge ? `email-${emailChallenge.resendAfter}` : 'email-closed'}
        isOpen={Boolean(emailChallenge)}
        email={pendingEmail ?? account.email}
        resendAfter={emailChallenge?.resendAfter}
        isConfirming={
          pendingEmail
            ? updateEmail.isPending
            : confirmEmailVerification.isPending
        }
        isResending={
          pendingEmail
            ? startEmailChange.isPending
            : startEmailVerification.isPending
        }
        errorMessage={emailModalError}
        onClose={() => {
          setEmailChallenge(null);
          setPendingEmail(null);
        }}
        onConfirm={handleConfirmEmailVerification}
        onResend={handleResendEmailVerification}
      />

      <DeleteAccountModal
        key={isDeleteModalOpen ? 'delete-open' : 'delete-closed'}
        isOpen={isDeleteModalOpen}
        isDeleting={deleteAccount.isPending}
        errorMessage={deleteError}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDeleteAccount}
      />
    </PageLayout>
  );
}
