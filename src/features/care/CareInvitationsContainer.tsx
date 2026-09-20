import React, { useState } from 'react';
import { useSeniors, useCareInvitations } from '../../hooks/queries/useCare';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { UserPlus, User, Clock } from 'lucide-react';
import { InviteModal } from './components/InviteModal';

export const CareInvitationsContainer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: seniorsData, isLoading: isLoadingSeniors } = useSeniors();
  const { data: invitationsData, isLoading: isLoadingInvitations } = useCareInvitations('sent', 'pending');

  const seniors = seniorsData?.items || [];
  const pendingInvitations = invitationsData?.items || [];

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Podopieczni</h1>
          <p className="text-gray-500">Zarządzaj swoimi seniorami i zaproszeniami</p>
        </div>
        <Button leftIcon={<UserPlus size={18} />} onClick={() => setIsModalOpen(true)}>
          Dodaj seniora
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Połączeni seniorzy */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User size={20} className="text-primary-600" />
              Twoi seniorzy
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingSeniors ? (
              <p className="text-sm text-gray-500">Ładowanie...</p>
            ) : seniors.length > 0 ? (
              <ul className="space-y-4">
                {seniors.map((item) => (
                  <li key={item.relationshipId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div>
                      <p className="font-medium text-gray-900">{item.senior.firstName} {item.senior.lastName}</p>
                      <p className="text-sm text-gray-500">Połączono</p>
                    </div>
                    <Badge variant="success">Aktywny</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-6 text-gray-500">
                Nie masz jeszcze połączonych seniorów.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Wysłane zaproszenia */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock size={20} className="text-orange-500" />
              Oczekujące zaproszenia
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingInvitations ? (
              <p className="text-sm text-gray-500">Ładowanie...</p>
            ) : pendingInvitations.length > 0 ? (
              <ul className="space-y-4">
                {pendingInvitations.map((invitation) => (
                  <li key={invitation.invitationId} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100 gap-2">
                    <div>
                      <p className="font-medium text-gray-900">{invitation.recipient.firstName} {invitation.recipient.lastName}</p>
                      <p className="text-sm text-gray-500">Wysłano: {new Date(invitation.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Badge variant="warning">Oczekujące</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-6 text-gray-500">
                Brak oczekujących zaproszeń.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <InviteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
