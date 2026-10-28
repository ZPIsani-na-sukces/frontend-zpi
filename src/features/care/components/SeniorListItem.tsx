import React from 'react';
import { Trash2 } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import type { SeniorSummaryDto } from '../../../types/care.types';

interface SeniorListItemProps {
  item: SeniorSummaryDto;
  onRemove: (item: SeniorSummaryDto) => void;
}

export const SeniorListItem: React.FC<SeniorListItemProps> = ({
  item,
  onRemove,
}) => {
  const fullName = `${item.senior.firstName} ${item.senior.lastName}`.trim();

  return (
    <li className="group flex items-center justify-between py-3 sm:py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-all px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl gap-3">
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-title-small sm:text-title-medium font-bold shrink-0">
          {item.senior.firstName.charAt(0)}
          {item.senior.lastName.charAt(0)}
        </div>
        <div className="flex flex-col min-w-0">
          <p className="text-label-medium sm:text-label-large text-gray-900 truncate">
            {fullName}
          </p>
          <p className="text-body-small text-gray-500 mt-0.5 truncate">
            Połączono
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Badge
          variant="success"
          size="sm"
          className="px-2.5 sm:px-3 py-1 font-semibold rounded-full shadow-2xs bg-success-50 text-success-700 border border-success-200"
        >
          Aktywny
        </Badge>

        <button
          type="button"
          onClick={() => onRemove(item)}
          aria-label={`Usuń połączenie z ${fullName}`}
          title="Usuń połączenie"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-input-helper hover:text-error hover:bg-input-error-bg transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </li>
  );
};
