import React, { useState } from 'react';
import { useSeniors, useCareInvitations } from '../../hooks/queries/useCare';

import { Button } from '../../components/ui/Button';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { UserPlus, User, Clock } from 'lucide-react';
import { InviteModal } from './components/InviteModal';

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
        <Card>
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
                <ul className="space-y-3">
                  {seniorsData?.pages.map((page, i) => (
                    <React.Fragment key={i}>
                      {page.items.map((item) => (
                        <li key={item.relationshipId} className="flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                              {item.senior.firstName.charAt(0)}{item.senior.lastName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{item.senior.firstName} {item.senior.lastName}</p>
                              <p className="text-sm text-gray-500">Aktywny podopieczny</p>
                            </div>
                          </div>
                          <Badge variant="success">Aktywny</Badge>
                        </li>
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
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                <User className="mx-auto h-10 w-10 text-gray-400 mb-2" />
                <p>Nie masz jeszcze połączonych seniorów.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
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
                <ul className="space-y-3">
                  {invitationsData?.pages.map((page, i) => (
                    <React.Fragment key={i}>
                      {page.items.map((invitation) => (
                        <li key={invitation.invitationId} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 rounded-lg border border-gray-200 gap-3 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-sm">
                              {invitation.recipient.firstName.charAt(0)}{invitation.recipient.lastName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{invitation.recipient.firstName} {invitation.recipient.lastName}</p>
                              <p className="text-sm text-gray-500">Wysłano: {new Date(invitation.createdAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <Badge variant="warning">Oczekujące</Badge>
                        </li>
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
              <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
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
