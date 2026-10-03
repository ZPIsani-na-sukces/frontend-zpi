import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import type { InfiniteData } from '@tanstack/react-query';
import type { PageDto, RoutineTaskDto, RoutineType } from '../../../types/routines.types';
import { translateType } from '../utils';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { Tabs } from '../../../components/ui/Tabs';
import { Card } from '../../../components/ui/Card';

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
          <Card className="overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-500">Zadanie</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-500">Typ</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-500">Godzina</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-500 text-right">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data?.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map((task: RoutineTaskDto) => (
                      <tr key={task.taskId} className="hover:bg-gray-50/80 transition-all">
                        <td className="px-6 py-4">
                          <div className="font-semibold text-gray-900">{task.title}</div>
                          {task.instructions && (
                            <div className="text-sm text-gray-500 line-clamp-1">{task.instructions}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-medium">
                            {translateType(task.type)}
                        </td>
                        <td className="px-6 py-4 text-gray-600 font-medium">
                            {task.schedule.times.map(t => t.substring(0, 5)).join(', ')}
                        </td>
                        <td className="px-6 py-4 text-right space-x-3">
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
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
                {data?.pages[0]?.items.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-16 text-center">
                      <div className="text-gray-500 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 max-w-sm mx-auto p-6">
                        <p className="font-medium text-gray-900 mb-1">Brak zadań</p>
                        <p className="text-sm">Brak zaplanowanych zadań dla wybranego filtru.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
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
