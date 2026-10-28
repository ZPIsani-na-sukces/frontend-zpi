import React from 'react';
import { KeyRound, QrCode } from 'lucide-react';
import {
  ButtonTabs,
  type ButtonTab,
} from '../../../components/ui/ButtonTabs';
import type { InvitationTabId } from '../../../types/care.types';
import type { CareInvitationFlowState } from '../hooks/useCareInvitationFlow';
import { EnterInvitationCodeSection } from './EnterInvitationCodeSection';
import { GenerateInvitationCodeSection } from './GenerateInvitationCodeSection';

const INVITATION_TABS: readonly ButtonTab<InvitationTabId>[] = [
  {
    id: 'enter-code',
    label: 'Wpisz kod',
    leftIcon: <KeyRound className="w-4 h-4" />,
  },
  {
    id: 'generate-code',
    label: 'Wygeneruj kod',
    leftIcon: <QrCode className="w-4 h-4" />,
  },
];

export interface CareInvitationTabsContentProps {
  flow: CareInvitationFlowState;
}

export const CareInvitationTabsContent: React.FC<
  CareInvitationTabsContentProps
> = ({ flow }) => {
  return (
    <div className="flex flex-col gap-5">
      <ButtonTabs
        tabs={INVITATION_TABS}
        activeTab={flow.activeTab}
        onChange={flow.setActiveTab}
        size="md"
        aria-label="Sposób połączenia z podopiecznym"
      />

      {flow.activeTab === 'enter-code' ? (
        <EnterInvitationCodeSection
          codeInput={flow.codeInput}
          onCodeInputChange={flow.onCodeInputChange}
          canCheckCode={flow.canCheckCode}
          isCheckingCode={flow.isCheckingCode}
          onCheckCode={flow.onCheckCode}
          preview={flow.preview}
          onDismissPreview={flow.onDismissPreview}
          previewErrorMessage={flow.previewErrorMessage}
          isAcceptingCode={flow.isAcceptingCode}
          onAcceptCode={flow.onAcceptCode}
          acceptErrorMessage={flow.acceptErrorMessage}
        />
      ) : (
        <GenerateInvitationCodeSection
          generatedInvitation={flow.generatedInvitation}
          remainingSeconds={flow.remainingSeconds}
          formattedRemainingTime={flow.formattedRemainingTime}
          isGeneratedCodeExpired={flow.isGeneratedCodeExpired}
          isGeneratingCode={flow.isGeneratingCode}
          onGenerateCode={flow.onGenerateCode}
          generateErrorMessage={flow.generateErrorMessage}
          isCodeCopied={flow.isCodeCopied}
          onCopyCode={flow.onCopyCode}
        />
      )}
    </div>
  );
};
