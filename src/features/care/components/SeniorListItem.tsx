import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import type { SeniorSummaryDto } from '../../../types/care.types';

interface SeniorListItemProps {
  item: SeniorSummaryDto;
}

export const SeniorListItem: React.FC<SeniorListItemProps> = ({ item }) => {
  return (
    <li className="group flex items-center justify-between py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-all px-3 -mx-3 rounded-xl">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg shrink-0">
          {item.senior.firstName.charAt(0)}{item.senior.lastName.charAt(0)}
        </div>
        <div className="flex flex-col">
          <p className="font-semibold text-gray-900 text-base">
            {item.senior.firstName} {item.senior.lastName}
          </p>
          <p className="text-sm text-gray-500 font-medium mt-0.5">Połączono</p>
        </div>
      </div>
      <Badge variant="success" className="px-3 py-1 font-semibold rounded-full shadow-sm bg-success-50 text-success-700 border border-success-200">
        Aktywny
      </Badge>
    </li>
  );
};
