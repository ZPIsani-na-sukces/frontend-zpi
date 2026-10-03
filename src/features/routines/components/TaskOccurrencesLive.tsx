import React, { useState } from 'react';
import { getStatusBadge, translateType } from '../utils';
import { useTaskOccurrences } from '../../../hooks/queries/useRoutines';
import { Button } from '../../../components/ui/Button';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';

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
    <Card>
      <CardHeader className="flex-row justify-between items-center pb-4">
        <CardTitle className="text-xl">Realizacja zadań</CardTitle>
        <div className="flex items-center gap-2">
            {!isToday && (
            <Button variant="text" size="sm" onClick={handleToday} className="mr-2">
              Wróć do dzisiaj
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handlePrevDay} className="px-2">
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <span className="text-sm font-semibold w-24 text-center text-gray-900">{dateLabel}</span>
          <Button variant="secondary" size="sm" onClick={handleNextDay} className="px-2">
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-2">
        {isLoading ? (
            <div className="flex justify-center p-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
        ) : data?.pages[0]?.items && data.pages[0].items.length > 0 ? (
            <>
              <ul className="flex flex-col">
                  {data.pages.map((page, i) => (
                    <React.Fragment key={i}>
                      {page.items.map(occ => {
                      const time = new Date(occ.scheduledAt).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
                      return (
                          <li key={occ.occurrenceId} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 hover:bg-gray-50/80 transition-all px-3 -mx-3 rounded-xl">
                              <div className="flex flex-col">
                                  <div className="font-semibold text-gray-900 text-base">{time} - {occ.title}</div>
                                  <div className="text-sm text-gray-500 font-medium mt-0.5">{translateType(occ.type)}</div>
                              </div>
                              <div className="shrink-0">{getStatusBadge(occ.status)}</div>
                          </li>
                      );
                      })}
                    </React.Fragment>
                  ))}
              </ul>
              {hasNextPage && (
                <div className="mt-6 flex justify-center">
                  <LoadMoreButton 
                    onClick={() => fetchNextPage()} 
                    isLoading={isFetchingNextPage} 
                  />
                </div>
              )}
            </>
        ) : (
            <div className="text-center py-10 px-4 bg-gray-50/50 rounded-xl border-2 border-dashed border-gray-200">
                <p className="font-medium text-gray-900 mb-1">Brak zadań na ten dzień</p>
                <p className="text-sm text-gray-500">Wybierz inną datę, aby zobaczyć plan.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
