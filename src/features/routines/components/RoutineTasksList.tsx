import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import type { InfiniteData } from '@tanstack/react-query';
import type { PageDto, RoutineTaskDto, RoutineType } from '../../../types/routines.types';
import { translateType } from '../utils';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { Tabs } from '../../../components/ui/Tabs';
import { Card } from '../../../components/ui/Card';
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
        <div className="flex justify-center p-10">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <>
          <Card className="overflow-hidden p-0">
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
                            className="text-gray-400 hover:text-primary-600 transition-colors"
                            title="Edytuj"
                          >
                            <Edit className="w-5 h-5 inline-block" />
                          </button>
                          <button
                            onClick={() => onDelete(task.taskId)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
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
          {hasNextPage && (
            <LoadMoreButton 
              onClick={() => fetchNextPage()} 
              isLoading={isFetchingNextPage} 
            />
          )}
        </>
      )}
    </div>
  );
}
