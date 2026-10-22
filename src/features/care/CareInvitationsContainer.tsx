import React, { useState } from 'react';
import { useSeniors, useCareInvitations } from '../../hooks/queries/useCare';

import { Button } from '../../components/ui/Button';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { PageHeader } from '../../components/ui/PageHeader';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';

import { UserPlus, User, Clock } from 'lucide-react';
import { ErrorState } from '../../components/ui/ErrorState';
import { InviteModal } from './components/InviteModal';
import { SeniorListItem } from './components/SeniorListItem';
import { InvitationListItem } from './components/InvitationListItem';

import { PageLayout } from '../../components/layout/PageLayout';

export const CareInvitationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { 
    data: seniorsData, 
    isLoading: isLoadingSeniors,
    isError: isErrorSeniors,
    refetch: refetchSeniors,
    fetchNextPage: fetchNextSeniors,
    hasNextPage: hasNextSeniors,
    isFetchingNextPage: isFetchingNextSeniors
  } = useSeniors();

  const { 
    data: invitationsData, 
    isLoading: isLoadingInvitations,
    isError: isErrorInvitations,
    refetch: refetchInvitations,
    fetchNextPage: fetchNextInvitations,
    hasNextPage: hasNextInvitations,
    isFetchingNextPage: isFetchingNextInvitations
  } = useCareInvitations('sent', 'pending');

  const hasSeniors = seniorsData?.pages?.[0]?.items?.length ? seniorsData.pages[0].items.length > 0 : false;
  const hasInvitations = invitationsData?.pages?.[0]?.items?.length ? invitationsData.pages[0].items.length > 0 : false;

  return (
    <PageLayout>
      <PageHeader 
        title="Podopieczni" 
        description="Zarządzaj swoimi seniorami i wysłanymi zaproszeniami."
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
              <ErrorState description="Nie udało się pobrać listy seniorów." onRetry={() => refetchSeniors()} />
            ) : hasSeniors ? (
              <>
                <ul className="flex flex-col">
                  {seniorsData?.pages.map((page, i) => (
                    <React.Fragment key={i}>
                      {page.items.map((item) => (
                        <SeniorListItem key={item.relationshipId} item={item} />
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
              <Clock size={20} className="text-orange-500 shrink-0" />
              <span>Oczekujące zaproszenia</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingInvitations ? (
              <div className="flex justify-center p-4">
                <Spinner variant="warning" />
              </div>
            ) : isErrorInvitations ? (
              <ErrorState description="Nie udało się pobrać listy zaproszeń." onRetry={() => refetchInvitations()} />
            ) : hasInvitations ? (
              <>
                <ul className="flex flex-col">
                  {invitationsData?.pages.map((page, i) => (
                    <React.Fragment key={i}>
                      {page.items.map((invitation) => (
                        <InvitationListItem key={invitation.invitationId} invitation={invitation} />
                      ))}
                    </React.Fragment>
                  ))}
                </ul>
                {hasNextInvitations && (
                  <div className="mt-4 sm:mt-6 flex justify-center">
                    <LoadMoreButton 
                      onClick={() => fetchNextInvitations()} 
                      isLoading={isFetchingNextInvitations} 
                    />
                  </div>
                )}
              </>
            ) : (
              <EmptyState
                icon={<Clock className="h-10 w-10" />}
                description="Brak oczekujących zaproszeń."
              />
            )}
          </CardContent>
        </Card>
      </div>

      <InviteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </PageLayout>
  );
};
