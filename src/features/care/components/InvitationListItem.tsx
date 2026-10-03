import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import type { CareInvitationDto } from '../../../types/care.types';

interface InvitationListItemProps {
  invitation: CareInvitationDto;
}

export const InvitationListItem: React.FC<InvitationListItemProps> = ({ invitation }) => {
  return (
    <li className="group flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-all px-3 -mx-3 rounded-xl gap-3">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-lg shrink-0">
          {invitation.recipient.firstName.charAt(0)}{invitation.recipient.lastName.charAt(0)}
        </div>
        <div className="flex flex-col">
          <p className="font-semibold text-gray-900 text-base">
            {invitation.recipient.firstName} {invitation.recipient.lastName}
          </p>
          <p className="text-sm text-gray-500 font-medium mt-0.5">
            Wysłano: {new Date(invitation.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
      <Badge variant="warning" className="px-3 py-1 font-semibold rounded-full shadow-sm bg-warning-50 text-warning-800 border border-warning-200 self-start sm:self-auto">
        Oczekujące
      </Badge>
    </li>
  );
};
