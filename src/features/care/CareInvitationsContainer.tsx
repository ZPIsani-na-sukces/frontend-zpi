import React, { useState } from 'react';
import { UserPlus, User, Link2 } from 'lucide-react';
import { useSeniors } from '../../hooks/queries/useCare';
import { useRemoveCareRelationship } from '../../hooks/mutations/useCare';
import type { SeniorSummaryDto } from '../../types/care.types';
import { Button } from '../../components/ui/Button';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import { PageLayout } from '../../components/layout/PageLayout';
import { InviteModal } from './components/InviteModal';
import { SeniorListItem } from './components/SeniorListItem';
import { CareInvitationTabsContent } from './components/CareInvitationTabsContent';
import { useCareInvitationFlow } from './hooks/useCareInvitationFlow';

export const CareInvitationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [seniorToRemove, setSeniorToRemove] =
    useState<SeniorSummaryDto | null>(null);
  const invitationFlow = useCareInvitationFlow();
  const removeRelationshipMutation = useRemoveCareRelationship();

  const {
    data: seniorsData,
    isLoading: isLoadingSeniors,
    isError: isErrorSeniors,
    refetch: refetchSeniors,
    fetchNextPage: fetchNextSeniors,
    hasNextPage: hasNextSeniors,
    isFetchingNextPage: isFetchingNextSeniors,
  } = useSeniors();

  const hasSeniors = seniorsData?.pages?.[0]?.items?.length
    ? seniorsData.pages[0].items.length > 0
    : false;

  const handleConfirmRemove = () => {
    if (!seniorToRemove) return;
    removeRelationshipMutation.mutate(seniorToRemove.relationshipId, {
      onSuccess: () => {
        setSeniorToRemove(null);
      },
    });
  };

  return (
    <PageLayout>
      <PageHeader
        title="Podopieczni"
        description="Zarządzaj swoimi seniorami i łącz konta za pomocą kodów zaproszeń."
        action={
          <Button
            leftIcon={<UserPlus size={18} />}
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto"
          >
            Dodaj seniora
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start">
        <Card className="h-full shadow-xs sm:shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-title-medium sm:text-title-large">
              <User size={20} className="text-primary-600 shrink-0" />
              <span>Twoi seniorzy</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingSeniors ? (
              <div className="flex justify-center p-4">
                <Spinner />
              </div>
            ) : isErrorSeniors ? (
              <ErrorState
                description="Nie udało się pobrać listy seniorów."
                onRetry={() => refetchSeniors()}
              />
            ) : hasSeniors ? (
              <>
                <ul className="flex flex-col">
                  {seniorsData?.pages.map((page, i) => (
                    <React.Fragment key={i}>
                      {page.items.map((item) => (
                        <SeniorListItem
                          key={item.relationshipId}
                          item={item}
                          onRemove={setSeniorToRemove}
                        />
                      ))}
                    </React.Fragment>
                  ))}
                </ul>
                {hasNextSeniors && (
                  <div className="mt-4 sm:mt-6 flex justify-center">
                    <LoadMoreButton
                      onClick={() => fetchNextSeniors()}
                      isLoading={isFetchingNextSeniors}
                    />
                  </div>
                )}
              </>
            ) : (
              <EmptyState
                icon={<User className="h-10 w-10" />}
                description="Nie masz jeszcze połączonych seniorów."
              />
            )}
          </CardContent>
        </Card>

        <Card className="h-full shadow-xs sm:shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-title-medium sm:text-title-large">
              <Link2 size={20} className="text-primary-600 shrink-0" />
              <span>Połącz z podopiecznym</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CareInvitationTabsContent flow={invitationFlow} />
          </CardContent>
        </Card>
      </div>

      <InviteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <ConfirmDialog
        isOpen={Boolean(seniorToRemove)}
        onClose={() => setSeniorToRemove(null)}
        onConfirm={handleConfirmRemove}
        title="Usuń połączenie z podopiecznym"
        confirmText="Usuń połączenie"
        cancelText="Anuluj"
        variant="danger"
        isLoading={removeRelationshipMutation.isPending}
      >
        <p className="text-body-medium text-on-surface">
          Czy na pewno chcesz zakończyć połączenie z podopiecznym{' '}
          <strong>
            {seniorToRemove?.senior.firstName} {seniorToRemove?.senior.lastName}
          </strong>
          ? Stracisz dostęp do jego danych oraz powiadomień.
        </p>
      </ConfirmDialog>
    </PageLayout>
  );
};
