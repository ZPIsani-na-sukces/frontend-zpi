import React, { createContext, useContext, useState, useMemo, type ReactNode } from 'react';
import { useSeniors } from '../hooks/queries/useCare';
import type { SeniorSummaryDto, UUID } from '../types/care.types';

interface ActiveSeniorContextValue {
  seniorId: UUID | undefined;
  setActiveSeniorId: (id: UUID) => void;
  activeSenior: SeniorSummaryDto | null;
  seniorName: string | undefined;
  isLoadingSeniors: boolean;
  seniors: SeniorSummaryDto[];
}

const ActiveSeniorContext = createContext<ActiveSeniorContextValue | undefined>(undefined);

export const ActiveSeniorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedSeniorId, setSelectedSeniorId] = useState<UUID | null>(null);

  const { data, isLoading } = useSeniors();
  const seniors = useMemo(() => data?.pages.flatMap(p => p.items) || [], [data]);

  const seniorId =
    selectedSeniorId && seniors.some(s => s.senior.userId === selectedSeniorId)
      ? selectedSeniorId
      : seniors[0]?.senior.userId;

  const activeSenior = seniors.find((s) => s.senior.userId === seniorId) || null;
  const seniorName = activeSenior
    ? `${activeSenior.senior.firstName} ${activeSenior.senior.lastName}`.trim()
    : undefined;

  const value: ActiveSeniorContextValue = {
    seniorId,
    setActiveSeniorId: (id: UUID) => setSelectedSeniorId(id),
    activeSenior,
    seniorName,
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
