import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import type { InfiniteData } from '@tanstack/react-query';
import type { PageDto, RoutineTaskDto, RoutineType } from '../../../types/routines.types';
import { translateType } from '../utils';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';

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
      <div className="flex space-x-2 border-b border-gray-200 pb-2">
          {[
              { id: 'all', label: 'Wszystkie' },
              { id: 'medication', label: 'Leki' },
              { id: 'meal', label: 'Posiłki' },
              { id: 'hydration', label: 'Nawodnienie' }
          ].map(tab => (
              <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id as RoutineType | 'all')}
                  className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                      activeTab === tab.id 
                          ? 'bg-primary-50 text-primary-700 border-b-2 border-primary-600' 
                          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
              >
                  {tab.label}
              </button>
          ))}
      </div>

      {isLoading ? (
        <div>Ładowanie zadań...</div>
      ) : (
        <>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500">Zadanie</th>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500">Typ</th>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500">Godzina</th>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500 text-right">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data?.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map((task: RoutineTaskDto) => (
                      <tr key={task.taskId} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{task.title}</div>
                          {task.instructions && (
                            <div className="text-sm text-gray-500 line-clamp-1">{task.instructions}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                            {translateType(task.type)}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                            {task.schedule.times.map(t => t.substring(0, 5)).join(', ')}
                        </td>
                        <td className="px-6 py-4 text-right space-x-3">
                          <button
                            onClick={() => onEdit(task)}
                            className="text-gray-500 hover:text-gray-700"
                            title="Edytuj"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => onDelete(task.taskId)}
                            className="text-red-500 hover:text-red-700"
                            title="Usuń"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
                {data?.pages[0]?.items.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      Brak zadań dla wybranego filtru.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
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
