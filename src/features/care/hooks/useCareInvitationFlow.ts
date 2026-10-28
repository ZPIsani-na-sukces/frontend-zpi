import { useState, useCallback, useEffect } from 'react';
import { useCareInvitationPreview } from '../../../hooks/queries/useCare';
import {
  useAcceptCareInvitation,
  useCreateCareInvitation,
} from '../../../hooks/mutations/useCare';
import type {
  CareInvitationDto,
  InvitationPreviewDto,
  InvitationTabId,
} from '../../../types/care.types';
import {
  formatCountdown,
  getCareInvitationErrorMessage,
  getRemainingSeconds,
  isValidInvitationCode,
  sanitizeInvitationCode,
} from '../utils/careInvitationUtils';

interface UseCareInvitationFlowOptions {
  initialTab?: InvitationTabId;
  onAcceptSuccess?: () => void;
}

export interface CareInvitationFlowState {
  activeTab: InvitationTabId;
  setActiveTab: (tab: InvitationTabId) => void;
  codeInput: string;
  onCodeInputChange: (value: string) => void;
  canCheckCode: boolean;
  isCheckingCode: boolean;
  onCheckCode: (e?: React.FormEvent) => void;
  preview: InvitationPreviewDto | null;
  onDismissPreview: () => void;
  previewErrorMessage: string | null;
  isAcceptingCode: boolean;
  onAcceptCode: () => void;
  acceptErrorMessage: string | null;
  generatedInvitation: CareInvitationDto | null;
  remainingSeconds: number;
  formattedRemainingTime: string;
  isGeneratedCodeExpired: boolean;
  isGeneratingCode: boolean;
  onGenerateCode: () => void;
  generateErrorMessage: string | null;
  isCodeCopied: boolean;
  onCopyCode: () => void;
}

export const useCareInvitationFlow = (
  options: UseCareInvitationFlowOptions = {}
): CareInvitationFlowState => {
  const { initialTab = 'enter-code', onAcceptSuccess } = options;

  const [activeTab, setActiveTab] = useState<InvitationTabId>(initialTab);
  const [codeInput, setCodeInput] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [generatedInvitation, setGeneratedInvitation] =
    useState<CareInvitationDto | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isCodeCopied, setIsCodeCopied] = useState(false);

  const previewQuery = useCareInvitationPreview(submittedCode);
  const acceptMutation = useAcceptCareInvitation();
  const createMutation = useCreateCareInvitation();

  useEffect(() => {
    const expiresAt = generatedInvitation?.expiresAt;
    if (!expiresAt) {
      return;
    }

    const intervalId = window.setInterval(() => {
      const nextSeconds = getRemainingSeconds(expiresAt);
      setRemainingSeconds(nextSeconds);
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [generatedInvitation]);

  const onCodeInputChange = useCallback(
    (rawValue: string) => {
      const sanitized = sanitizeInvitationCode(rawValue);
      setCodeInput(sanitized);
      if (submittedCode && sanitized !== submittedCode) {
        setSubmittedCode(null);
        acceptMutation.reset();
      }
    },
    [submittedCode, acceptMutation]
  );

  const canCheckCode = isValidInvitationCode(codeInput);

  const onCheckCode = useCallback(
    (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      if (!isValidInvitationCode(codeInput)) return;
      acceptMutation.reset();
      if (submittedCode === codeInput) {
        previewQuery.refetch();
      } else {
        setSubmittedCode(codeInput);
      }
    },
    [codeInput, submittedCode, previewQuery, acceptMutation]
  );

  const onDismissPreview = useCallback(() => {
    setSubmittedCode(null);
    acceptMutation.reset();
  }, [acceptMutation]);

  const onAcceptCode = useCallback(() => {
    if (!submittedCode || !isValidInvitationCode(submittedCode)) return;
    acceptMutation.mutate(
      { code: submittedCode },
      {
        onSuccess: () => {
          setCodeInput('');
          setSubmittedCode(null);
          onAcceptSuccess?.();
        },
      }
    );
  }, [submittedCode, acceptMutation, onAcceptSuccess]);

  const onGenerateCode = useCallback(() => {
    setIsCodeCopied(false);
    createMutation.mutate(undefined, {
      onSuccess: (invitation) => {
        setGeneratedInvitation(invitation);
        setRemainingSeconds(getRemainingSeconds(invitation.expiresAt));
      },
    });
  }, [createMutation]);

  const onCopyCode = useCallback(() => {
    if (!generatedInvitation?.code || remainingSeconds <= 0) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(generatedInvitation.code).then(() => {
        setIsCodeCopied(true);
        setTimeout(() => setIsCodeCopied(false), 2500);
      });
    }
  }, [generatedInvitation, remainingSeconds]);

  const isCurrentCodePreviewed =
    Boolean(submittedCode) && submittedCode === codeInput;

  const preview =
    isCurrentCodePreviewed && previewQuery.data ? previewQuery.data : null;

  const previewErrorMessage =
    isCurrentCodePreviewed && previewQuery.isError
      ? getCareInvitationErrorMessage(
          previewQuery.error,
          'Nie udało się pobrać informacji o zaproszeniu.'
        )
      : null;

  const acceptErrorMessage = acceptMutation.isError
    ? getCareInvitationErrorMessage(
        acceptMutation.error,
        'Nie udało się zatwierdzić połączenia.'
      )
    : null;

  const generateErrorMessage = createMutation.isError
    ? getCareInvitationErrorMessage(
        createMutation.error,
        'Nie udało się wygenerować kodu zaproszenia.'
      )
    : null;

  const isGeneratedCodeExpired =
    Boolean(generatedInvitation) && remainingSeconds <= 0;

  return {
    activeTab,
    setActiveTab,
    codeInput,
    onCodeInputChange,
    canCheckCode,
    isCheckingCode: previewQuery.isFetching,
    onCheckCode,
    preview,
    onDismissPreview,
    previewErrorMessage,
    isAcceptingCode: acceptMutation.isPending,
    onAcceptCode,
    acceptErrorMessage,
    generatedInvitation,
    remainingSeconds,
    formattedRemainingTime: formatCountdown(remainingSeconds),
    isGeneratedCodeExpired,
    isGeneratingCode: createMutation.isPending,
    onGenerateCode,
    generateErrorMessage,
    isCodeCopied,
    onCopyCode,
  };
};
