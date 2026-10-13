import React from 'react';
import { Edit, Trash2, Clock } from 'lucide-react';
import type { InfiniteData } from '@tanstack/react-query';
import type { PageDto, RoutineTaskDto, RoutineType } from '../../../types/routines.types';
import { translateType } from '../utils';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { Tabs } from '../../../components/ui/Tabs';
import { Card } from '../../../components/ui/Card';
import { Spinner } from '../../../components/ui/Spinner';
import { Button } from '../../../components/ui/Button';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../../components/ui/Table';

interface RoutineTasksListProps {
  isLoading: boolean;
  data: InfiniteData<PageDto<RoutineTaskDto>> | undefined;
  fetchNextPage: () => void;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  activeTab: RoutineType | 'all';
  onTabChange: (tab: RoutineType | 'all') => void;
  onEdit: (task: RoutineTaskDto) => void;
  onDelete: (taskId: string) => void;
}

export function RoutineTasksList({
  isLoading,
  data,
  activeTab,
  onTabChange,
  onEdit,
  onDelete,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage
}: RoutineTasksListProps) {
  return (
    <div className="space-y-4">
      <Tabs
        activeTab={activeTab}
        onChange={(id) => onTabChange(id as RoutineType | 'all')}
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
      ) : (
        <>
          <Card className="hidden md:block overflow-hidden p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Zadanie</TableHead>
                  <TableHead>Typ</TableHead>
                  <TableHead>Godzina</TableHead>
                  <TableHead className="text-right">Akcje</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map((task: RoutineTaskDto) => (
                      <TableRow key={task.taskId}>
                        <TableCell>
                          <div className="text-label-large text-gray-900">{task.title}</div>
                          {task.instructions && (
                            <div className="text-body-small text-gray-500 line-clamp-1">{task.instructions}</div>
                          )}
                        </TableCell>
                        <TableCell className="text-gray-600 font-medium">
                            {translateType(task.type)}
                        </TableCell>
                        <TableCell className="text-gray-600 font-medium">
                            {task.schedule.times.map(t => t.substring(0, 5)).join(', ')}
                        </TableCell>
                        <TableCell className="text-right space-x-3">
                          <button
                            onClick={() => onEdit(task)}
                            className="text-gray-400 hover:text-primary-600 transition-colors cursor-pointer"
                            title="Edytuj"
                          >
                            <Edit className="w-5 h-5 inline-block" />
                          </button>
                          <button
                            onClick={() => onDelete(task.taskId)}
                            className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Usuń"
                          >
                            <Trash2 className="w-5 h-5 inline-block" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </React.Fragment>
                ))}
                {data?.pages[0]?.items.length === 0 && (
                  <TableEmpty 
                    colSpan={4} 
                    title="Brak zadań" 
                    description="Brak zaplanowanych zadań dla wybranego filtru." 
                  />
                )}
              </TableBody>
            </Table>
          </Card>

          <div className="flex flex-col gap-3 md:hidden">
            {data?.pages[0]?.items.length === 0 ? (
              <EmptyState 
                title="Brak zadań" 
                description="Brak zaplanowanych zadań dla wybranego filtru."
                className="py-10"
              />
            ) : (
              data?.pages.map((page, i) => (
                <React.Fragment key={i}>
                  {page.items.map((task: RoutineTaskDto) => (
                    <Card key={task.taskId} className="p-4 shadow-xs">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1.5">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                              {translateType(task.type)}
                            </span>
                            <div className="flex items-center gap-1 text-caption text-gray-500 font-medium">
                              <Clock className="w-3.5 h-3.5" />
                              <span>{task.schedule.times.map(t => t.substring(0, 5)).join(', ')}</span>
                            </div>
                          </div>
                          <h4 className="text-label-large font-bold text-gray-900 break-words">
                            {task.title}
                          </h4>
                          {task.instructions && (
                            <p className="text-body-small text-gray-600 mt-1 break-words">
                              {task.instructions}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-gray-100">
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<Edit className="w-4 h-4" />}
                          onClick={() => onEdit(task)}
                          className="flex-1 sm:flex-initial"
                        >
                          Edytuj
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          leftIcon={<Trash2 className="w-4 h-4" />}
                          onClick={() => onDelete(task.taskId)}
                          className="flex-1 sm:flex-initial"
                        >
                          Usuń
                        </Button>
                      </div>
                    </Card>
                  ))}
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
