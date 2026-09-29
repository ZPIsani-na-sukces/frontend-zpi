import React from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useSeniors } from '../../hooks/queries/useCare';
import { Select } from '../ui/Select';
import { Loader2 } from 'lucide-react';

export interface TopbarProps {
  showSeniorSelector?: boolean;
}

export const Topbar: React.FC<TopbarProps> = ({ showSeniorSelector = false }) => {
  const { activeSeniorId, setActiveSeniorId } = useActiveSenior();
  const { data, isLoading } = useSeniors();
  const seniors = data?.pages.flatMap(p => p.items) || [];

  const seniorOptions = seniors.map((s) => ({
    value: s.senior.userId,
    label: `${s.senior.firstName} ${s.senior.lastName}`,
  }));

  return (
    <header className="h-16 border-b border-border bg-surface flex items-center justify-between px-6 md:px-10 shrink-0">
      <div className="flex items-center">
        <h1 className="text-h6 font-bold text-on-surface hidden md:block">
          Panel Opiekuna
        </h1>
      </div>
      
      {showSeniorSelector && (
        <div className="flex items-center gap-4 w-64">
          {isLoading ? (
            <div className="flex items-center gap-2 text-input-helper">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-body-small">Ładowanie...</span>
            </div>
          ) : seniors.length > 0 ? (
            <Select
              value={activeSeniorId || ''}
              onChange={(e) => setActiveSeniorId(e.target.value)}
              options={seniorOptions}
              placeholder="Wybierz podopiecznego..."
              containerClassName="w-full"
            />
          ) : (
            <span className="text-body-small text-input-helper">
              Brak podopiecznych
            </span>
          )}
        </div>
      )}
    </header>
  );
};
