import React, { createContext, useContext, useState, useMemo, type ReactNode } from 'react';
import { useSeniors } from '../hooks/queries/useCare';
import type { SeniorSummaryDto, UUID } from '../types/care.types';

interface ActiveSeniorContextValue {
  activeSeniorId: UUID | null;
  setActiveSeniorId: (id: UUID) => void;
  activeSenior: SeniorSummaryDto | null;
  isLoadingSeniors: boolean;
  seniors: SeniorSummaryDto[];
}

const ActiveSeniorContext = createContext<ActiveSeniorContextValue | undefined>(undefined);

export const ActiveSeniorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedSeniorId, setSelectedSeniorId] = useState<UUID | null>(null);

  const { data, isLoading } = useSeniors();
  const seniors = useMemo(() => data?.pages.flatMap(p => p.items) || [], [data]);

  const activeSeniorId =
    selectedSeniorId && seniors.some(s => s.senior.userId === selectedSeniorId)
      ? selectedSeniorId
      : seniors[0]?.senior.userId ?? null;

  const activeSenior = seniors.find((s) => s.senior.userId === activeSeniorId) || null;

  const value: ActiveSeniorContextValue = {
    activeSeniorId,
    setActiveSeniorId: (id: UUID) => setSelectedSeniorId(id),
    activeSenior,
    isLoadingSeniors: isLoading,
    seniors,
  };

  return (
    <ActiveSeniorContext.Provider value={value}>
      {children}
    </ActiveSeniorContext.Provider>
  );
};

export const useActiveSenior = (): ActiveSeniorContextValue => {
  const context = useContext(ActiveSeniorContext);
  if (context === undefined) {
    throw new Error('useActiveSenior must be used within an ActiveSeniorProvider');
  }
  return context;
};
