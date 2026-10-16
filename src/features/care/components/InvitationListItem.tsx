import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import type { CareInvitationDto } from '../../../types/care.types';

interface InvitationListItemProps {
  invitation: CareInvitationDto;
}

export const InvitationListItem: React.FC<InvitationListItemProps> = ({ invitation }) => {
  return (
    <li className="group flex items-center justify-between py-3 sm:py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-all px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl gap-3">
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 text-title-small sm:text-title-medium font-bold shrink-0">
          {invitation.recipient.firstName.charAt(0)}{invitation.recipient.lastName.charAt(0)}
        </div>
        <div className="flex flex-col min-w-0">
          <p className="text-label-medium sm:text-label-large text-gray-900 truncate">
            {invitation.recipient.firstName} {invitation.recipient.lastName}
          </p>
          <p className="text-body-small text-gray-500 mt-0.5 truncate">
            Wysłano: {new Date(invitation.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
      <Badge variant="warning" size="sm" className="px-2.5 sm:px-3 py-1 font-semibold rounded-full shadow-2xs bg-warning-50 text-warning-800 border border-warning-200 shrink-0">
        Oczekujące
      </Badge>
    </li>
  );
};
