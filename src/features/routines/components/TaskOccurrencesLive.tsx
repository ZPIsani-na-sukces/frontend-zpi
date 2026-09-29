import React, { useState } from 'react';
import { getStatusBadge, translateType } from '../utils';
import { useTaskOccurrences } from '../../../hooks/queries/useRoutines';
import { Button } from '../../../components/ui/Button';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TaskOccurrencesLiveProps {
  seniorId: string;
}

export function TaskOccurrencesLive({ seniorId }: TaskOccurrencesLiveProps) {
  const [dateOffset, setDateOffset] = useState(0);

  const selectedDate = new Date();
  selectedDate.setDate(selectedDate.getDate() + dateOffset);
  
  const startOfDay = new Date(selectedDate);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(selectedDate);
  endOfDay.setHours(23, 59, 59, 999);
  
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useTaskOccurrences(
    seniorId, 
    startOfDay.toISOString(), 
    endOfDay.toISOString()
  );

  const handlePrevDay = () => setDateOffset(prev => prev - 1);
  const handleNextDay = () => setDateOffset(prev => prev + 1);
  const handleToday = () => setDateOffset(0);

  const isToday = dateOffset === 0;
  const isYesterday = dateOffset === -1;
  const isTomorrow = dateOffset === 1;

  let dateLabel = selectedDate.toLocaleDateString('pl-PL');
  if (isToday) dateLabel = 'Dzisiaj';
  else if (isYesterday) dateLabel = 'Wczoraj';
  else if (isTomorrow) dateLabel = 'Jutro';

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium">Realizacja zadań</h2>
        <div className="flex items-center gap-2">
            {!isToday && (
            <Button variant="text" size="sm" onClick={handleToday} className="ml-2">
              Wróć do dzisiaj
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handlePrevDay}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm font-medium w-24 text-center">{dateLabel}</span>
          <Button variant="secondary" size="sm" onClick={handleNextDay}>
            <ChevronRight className="w-4 h-4" />
          </Button>

        </div>
      </div>
      
      {isLoading ? (
          <div>Ładowanie...</div>
      ) : data?.pages[0]?.items && data.pages[0].items.length > 0 ? (
          <>
            <div className="space-y-3">
                {data.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map(occ => {
                    const time = new Date(occ.scheduledAt).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
                    return (
                        <div key={occ.occurrenceId} className="flex items-center justify-between p-3 border rounded bg-gray-50">
                            <div>
                                <div className="font-medium">{time} - {occ.title}</div>
                                <div className="text-sm text-gray-500">{translateType(occ.type)}</div>
                            </div>
                            <div>{getStatusBadge(occ.status)}</div>
                        </div>
                    );
                    })}
                  </React.Fragment>
                ))}
            </div>
            {hasNextPage && (
              <LoadMoreButton 
                onClick={() => fetchNextPage()} 
                isLoading={isFetchingNextPage} 
              />
            )}
          </>
      ) : (
          <div className="text-gray-500">Brak zadań zaplanowanych na wybrany dzień.</div>
      )}
    </div>
  );
}
