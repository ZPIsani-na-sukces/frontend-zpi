import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  KeyRound,
  Copy,
  Check,
  RefreshCw,
  Clock,
  AlertCircle,
} from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../lib/utils';
import type { CareInvitationDto } from '../../../types/care.types';
import { formatInvitationCodeDisplay } from '../utils/careInvitationUtils';

const TOTAL_VALIDITY_SECONDS = 15 * 60;

export interface GenerateInvitationCodeSectionProps {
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

export const GenerateInvitationCodeSection: React.FC<
  GenerateInvitationCodeSectionProps
> = ({
  generatedInvitation,
  remainingSeconds,
  formattedRemainingTime,
  isGeneratedCodeExpired,
  isGeneratingCode,
  onGenerateCode,
  generateErrorMessage,
  isCodeCopied,
  onCopyCode,
}) => {
  const progressPercent = Math.min(
    100,
    Math.max(0, (remainingSeconds / TOTAL_VALIDITY_SECONDS) * 100)
  );

  return (
    <div className="flex flex-col gap-4">
      <p className="text-body-small text-input-helper">
        Wygeneruj 6-cyfrowy kod zaproszenia lub pokaż kod QR seniorowi. Senior
        po wpisaniu lub zeskanowaniu kodu zobaczy Twoje imię i będzie mógł
        zatwierdzić połączenie.
      </p>

      {generateErrorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-input-error-bg border border-error/30 text-error text-body-small"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{generateErrorMessage}</span>
        </div>
      )}

      {generatedInvitation ? (
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 p-4 sm:p-5 rounded-xl bg-background border border-input-border-subtle">
          <div
            className={cn(
              'p-3 rounded-2xl bg-surface border border-input-border-subtle shadow-2xs shrink-0 transition-opacity',
              isGeneratedCodeExpired && 'opacity-30 grayscale'
            )}
          >
            <QRCodeSVG
              value={generatedInvitation.code}
              size={136}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#1C2833"
              title={`Kod QR zaproszenia: ${generatedInvitation.code}`}
            />
          </div>

          <div className="flex-1 flex flex-col items-center sm:items-start justify-between gap-3.5 w-full min-w-0">
            <div className="flex flex-col items-center sm:items-start gap-1.5 w-full">
              <span className="text-label-small text-input-helper uppercase tracking-wider">
                Twój kod zaproszenia
              </span>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 w-full">
                <div className="inline-flex items-center gap-2.5 py-2 pl-4 pr-2.5 rounded-xl bg-surface border border-primary/20 shadow-2xs">
                  <span
                    aria-label="Wygenerowany kod zaproszenia"
                    className={cn(
                      'text-2xl sm:text-3xl font-bold tracking-[0.18em] select-all tabular-nums',
                      isGeneratedCodeExpired
                        ? 'text-input-helper line-through opacity-50'
                        : 'text-primary'
                    )}
                  >
                    {formatInvitationCodeDisplay(generatedInvitation.code)}
                  </span>

                  {!isGeneratedCodeExpired && (
                    <button
                      type="button"
                      onClick={onCopyCode}
                      aria-label={
                        isCodeCopied
                          ? 'Skopiowano kod zaproszenia'
                          : 'Kopiuj kod zaproszenia'
                      }
                      title={isCodeCopied ? 'Skopiowano' : 'Kopiuj kod'}
                      className={cn(
                        'w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer shrink-0',
                        isCodeCopied
                          ? 'bg-success/10 text-success'
                          : 'text-input-helper hover:text-primary hover:bg-primary/10'
                      )}
                    >
                      {isCodeCopied ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                  )}
                </div>

                {isGeneratedCodeExpired && (
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    leftIcon={<RefreshCw className="w-4 h-4" />}
                    onClick={onGenerateCode}
                    isLoading={isGeneratingCode}
                  >
                    Wygeneruj nowy kod
                  </Button>
                )}
              </div>
            </div>

            <div
              aria-live="polite"
              className="flex flex-col items-center sm:items-start gap-1.5 w-full"
            >
              <div
                className={cn(
                  'inline-flex items-center gap-1.5 text-body-small',
                  isGeneratedCodeExpired
                    ? 'text-error font-bold'
                    : 'text-input-helper'
                )}
              >
                <Clock
                  className={cn(
                    'w-4 h-4 shrink-0',
                    isGeneratedCodeExpired ? 'text-error' : 'text-primary'
                  )}
                />
                {isGeneratedCodeExpired ? (
                  <span>Kod zaproszenia wygasł</span>
                ) : (
                  <span>
                    Ważny jeszcze przez{' '}
                    <strong className="font-bold text-on-surface tabular-nums">
                      {formattedRemainingTime}
                    </strong>
                  </span>
                )}
              </div>

              {!isGeneratedCodeExpired && (
                <div className="w-full h-1.5 bg-input-border-subtle/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-1000 ease-linear"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center gap-3 p-6 rounded-xl bg-background border border-dashed border-input-border-subtle">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <KeyRound className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-sm">
            <p className="text-title-small font-bold text-on-surface">
              Kod jednorazowy i kod QR (ważne 15 minut)
            </p>
            <p className="text-body-small text-input-helper">
              Jeśli masz już aktywny, oczekujący kod, zostanie on wyświetlony
              ponownie.
            </p>
          </div>
          <Button
            type="button"
            variant="primary"
            leftIcon={<KeyRound className="w-5 h-5" />}
            onClick={onGenerateCode}
            isLoading={isGeneratingCode}
            className="w-full sm:w-auto mt-1"
          >
            Wygeneruj kod zaproszenia
          </Button>
        </div>
      )}
    </div>
  );
};
