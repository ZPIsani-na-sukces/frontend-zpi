import React from 'react';
import { Search, AlertCircle, KeyRound } from 'lucide-react';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { InvitationPreviewDto } from '../../../types/care.types';
import { InvitationPreviewModal } from './InvitationPreviewModal';

export interface EnterInvitationCodeSectionProps {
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
}

export const EnterInvitationCodeSection: React.FC<
  EnterInvitationCodeSectionProps
> = ({
  codeInput,
  onCodeInputChange,
  canCheckCode,
  isCheckingCode,
  onCheckCode,
  preview,
  onDismissPreview,
  previewErrorMessage,
  isAcceptingCode,
  onAcceptCode,
  acceptErrorMessage,
}) => {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-body-small text-input-helper">
        Wpisz 6-cyfrowy kod zaproszenia otrzymany od seniora, aby sprawdzić kto
        Cię zaprosił i zatwierdzić połączenie.
      </p>

      <form
        onSubmit={onCheckCode}
        className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2.5"
      >
        <div className="flex-1">
          <Input
            label="Kod zaproszenia (6 cyfr)"
            value={codeInput}
            onChange={(e) => onCodeInputChange(e.target.value)}
            placeholder="np. 123456"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            leftIcon={<KeyRound className="w-5 h-5" />}
            disabled={isCheckingCode || isAcceptingCode}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          leftIcon={<Search className="w-4 h-4" />}
          disabled={!canCheckCode || isAcceptingCode}
          isLoading={isCheckingCode}
          className="w-full sm:w-auto shrink-0"
        >
          Sprawdź kod
        </Button>
      </form>

      {previewErrorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-input-error-bg border border-error/30 text-error text-body-small"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{previewErrorMessage}</span>
        </div>
      )}

      <InvitationPreviewModal
        isOpen={Boolean(preview)}
        onClose={onDismissPreview}
        code={codeInput}
        preview={preview}
        isAccepting={isAcceptingCode}
        acceptErrorMessage={acceptErrorMessage}
        onAccept={onAcceptCode}
      />
    </div>
  );
};
