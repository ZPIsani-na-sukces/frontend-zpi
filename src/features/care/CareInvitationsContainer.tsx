import React, { useState } from 'react';
import { useSeniors, useCareInvitations } from '../../hooks/queries/useCare';

import { Button } from '../../components/ui/Button';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { UserPlus, User, Clock } from 'lucide-react';
import { InviteModal } from './components/InviteModal';
import { SeniorListItem } from './components/SeniorListItem';
import { InvitationListItem } from './components/InvitationListItem';

export const CareInvitationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { 
    data: seniorsData, 
    isLoading: isLoadingSeniors,
    fetchNextPage: fetchNextSeniors,
    hasNextPage: hasNextSeniors,
    isFetchingNextPage: isFetchingNextSeniors
  } = useSeniors();

  const { 
    data: invitationsData, 
    isLoading: isLoadingInvitations,
    fetchNextPage: fetchNextInvitations,
    hasNextPage: hasNextInvitations,
    isFetchingNextPage: isFetchingNextInvitations
  } = useCareInvitations('sent', 'pending');

  const hasSeniors = seniorsData?.pages?.[0]?.items?.length ? seniorsData.pages[0].items.length > 0 : false;
  const hasInvitations = invitationsData?.pages?.[0]?.items?.length ? invitationsData.pages[0].items.length > 0 : false;

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Podopieczni</h1>
          <p className="text-gray-500">Zarządzaj swoimi seniorami i zaproszeniami</p>
        </div>
        <Button leftIcon={<UserPlus size={18} />} onClick={() => setIsModalOpen(true)}>
          Dodaj seniora
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <Card className="h-full shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User size={20} className="text-primary-600" />
              Twoi seniorzy
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingSeniors ? (
              <div className="flex justify-center p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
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
                  <div className="mt-6 flex justify-center">
                    <LoadMoreButton 
                      onClick={() => fetchNextSeniors()} 
                      isLoading={isFetchingNextSeniors} 
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                <User className="mx-auto h-10 w-10 text-gray-400 mb-2" />
                <p>Nie masz jeszcze połączonych seniorów.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="h-full shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock size={20} className="text-orange-500" />
              Oczekujące zaproszenia
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingInvitations ? (
              <div className="flex justify-center p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              </div>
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
                  <div className="mt-6 flex justify-center">
                    <LoadMoreButton 
                      onClick={() => fetchNextInvitations()} 
                      isLoading={isFetchingNextInvitations} 
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
                <Clock className="mx-auto h-10 w-10 text-gray-400 mb-2" />
                <p>Brak oczekujących zaproszeń.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <InviteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
