import React, { useState } from 'react';
import { getStatusBadge, translateType } from '../utils';
import { useTaskOccurrences } from '../../../hooks/queries/useRoutines';
import { Button } from '../../../components/ui/Button';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { ErrorState } from '../../../components/ui/ErrorState';
import { Card } from '../../../components/ui/Card';
import { Spinner } from '../../../components/ui/Spinner';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Tabs } from '../../../components/ui/Tabs';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../../components/ui/Table';
import type { RoutineType, TaskOccurrenceDto } from '../../../types/routines.types';

interface TaskOccurrencesLiveProps {
  seniorId: string;
}

export function TaskOccurrencesLive({ seniorId }: TaskOccurrencesLiveProps) {
  const [dateOffset, setDateOffset] = useState(0);
  const [activeTab, setActiveTab] = useState<RoutineType | 'all'>('all');

  const selectedDate = new Date();
  selectedDate.setDate(selectedDate.getDate() + dateOffset);
  
  const startOfDay = new Date(selectedDate);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(selectedDate);
  endOfDay.setHours(23, 59, 59, 999);
  
  const { data, isLoading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useTaskOccurrences(
    seniorId, 
    startOfDay.toISOString(), 
    endOfDay.toISOString(),
    activeTab === 'all' ? undefined : activeTab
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
    <div className="space-y-4">
      <Card className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <h3 className="text-title-medium sm:text-title-large font-bold text-gray-900">Realizacja zadań</h3>
          <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto">
            {!isToday && (
              <Button variant="text" size="sm" onClick={handleToday} className="mr-2 max-sm:mr-1 max-sm:text-xs px-2">
                Wróć do dzisiaj
              </Button>
            )}
            <Button variant="secondary" size="sm" onClick={handlePrevDay} className="px-2 shrink-0">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <span className="text-label-medium w-24 text-center text-gray-900 shrink-0 font-medium">{dateLabel}</span>
            <Button variant="secondary" size="sm" onClick={handleNextDay} className="px-2 shrink-0">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Card>

      <Tabs
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as RoutineType | 'all')}
        tabs={[
          { id: 'all', label: 'Wszystkie' },
          { id: 'medication', label: 'Leki' },
          { id: 'meal', label: 'Posiłki' },
          { id: 'hydration', label: 'Nawodnienie' }
        ]}
      />

      {isLoading ? (
        <div className="flex justify-center p-8 sm:p-10">
          <Spinner />
        </div>
      ) : isError ? (
        <ErrorState description="Nie udało się pobrać realizacji zadań z serwera." onRetry={() => refetch()} className="py-10" />
      ) : (
        <>
          <Card className="hidden md:block overflow-hidden p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Zadanie</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead>Godzina</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map((occ: TaskOccurrenceDto) => {
                      const time = new Date(occ.scheduledAt).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
                      return (
                        <TableRow key={occ.occurrenceId}>
                          <TableCell>
                            <div className="text-label-large text-gray-900">{occ.title}</div>
                            {occ.instructions && (
                              <div className="text-body-small text-gray-500 line-clamp-1">{occ.instructions}</div>
                            )}
                          </TableCell>
                          <TableCell className="text-gray-600 font-medium">
                            {translateType(occ.type)}
                          </TableCell>
                          <TableCell className="text-gray-600 font-medium">
                            {time}
                          </TableCell>
                          <TableCell className="text-right">
                            {getStatusBadge(occ.status)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </React.Fragment>
                ))}
                {data?.pages[0]?.items.length === 0 && (
                  <TableEmpty 
                    colSpan={4} 
                    title="Brak zadań na ten dzień" 
                    description="Wybierz inną datę lub filtr, aby zobaczyć plan." 
                  />
                )}
              </TableBody>
            </Table>
          </Card>

          <div className="flex flex-col gap-3 md:hidden">
            {data?.pages[0]?.items.length === 0 ? (
              <EmptyState 
                title="Brak zadań na ten dzień" 
                description="Wybierz inną datę lub filtr, aby zobaczyć plan."
                className="py-10"
              />
            ) : (
              data?.pages.map((page, i) => (
                <React.Fragment key={i}>
                  {page.items.map((occ: TaskOccurrenceDto) => {
                    const time = new Date(occ.scheduledAt).toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
                    return (
                      <Card key={occ.occurrenceId} className="p-4 shadow-xs">
                        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                              {translateType(occ.type)}
                            </span>
                            <div className="flex items-center gap-1 text-caption text-gray-500 font-medium">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{time}</span>
                            </div>
                          </div>
                          <div className="shrink-0">
                            {getStatusBadge(occ.status, 'sm')}
                          </div>
                        </div>

                        <div className="pt-2.5">
                          <h4 className="text-label-large font-bold text-gray-900 break-words">
                            {occ.title}
                          </h4>
                          {occ.instructions && (
                            <p className="text-body-small text-gray-600 mt-1 break-words">
                              {occ.instructions}
                            </p>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </React.Fragment>
              ))
            )}
          </div>

          {hasNextPage && (
            <div className="mt-4 sm:mt-6 flex justify-center">
              <LoadMoreButton 
                onClick={() => fetchNextPage()} 
                isLoading={isFetchingNextPage} 
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
