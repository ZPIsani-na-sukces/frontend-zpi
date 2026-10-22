import { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useRoutineTasks } from '../../hooks/queries/useRoutines';
import { useCreateRoutineTask, useUpdateRoutineTask, useDeleteRoutineTask } from '../../hooks/mutations/useRoutines';
import { RoutineModal } from './components/RoutineModal';
import { TaskOccurrencesLive } from './components/TaskOccurrencesLive';
import { RoutineTasksList } from './components/RoutineTasksList';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { PageHeader } from '../../components/ui/PageHeader';
import { ButtonTabs } from '../../components/ui/ButtonTabs';
import { Spinner } from '../../components/ui/Spinner';
import { CalendarClock, ListTodo } from 'lucide-react';
import type { RoutineTaskDto, SaveRoutineTaskRequest, RoutineType } from '../../types/routines.types';

import { PageLayout } from '../../components/layout/PageLayout';
import { NoSeniorSelectedState } from '../../components/layout/NoSeniorSelectedState';

export function RoutinesContainer() {
  const { seniorId, isLoadingSeniors } = useActiveSenior();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<RoutineTaskDto | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<RoutineType | 'all'>('all');
  const [activeViewTab, setActiveViewTab] = useState<'live' | 'list'>('live');

  const { data: tasksData, isLoading: tasksLoading, isError: tasksError, refetch: refetchTasks, fetchNextPage, hasNextPage, isFetchingNextPage } = useRoutineTasks(seniorId, activeTab === 'all' ? undefined : activeTab, true);
  
  const createTask = useCreateRoutineTask(seniorId!);
  const updateTask = useUpdateRoutineTask(seniorId!);
  const deleteTask = useDeleteRoutineTask(seniorId!);

  if (isLoadingSeniors) {
    return (
      <PageLayout>
        <div className="flex justify-center p-10">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (!seniorId) {
    return (
      <PageLayout>
        <PageHeader
          title="Zarządzanie zadaniami"
          description="Planuj leki, posiłki i przypomnienia dla swojego podopiecznego."
        />
        <NoSeniorSelectedState />
      </PageLayout>
    );
  }

  const handleSaveTask = (data: SaveRoutineTaskRequest) => {
    if (editingTask) {
      updateTask.mutate(
        {
          taskId: editingTask.taskId,
          data,
          etag: editingTask.version,
        },
        {
          onSuccess: () => setIsModalOpen(false),
        }
      );
    } else {
      createTask.mutate(data, {
        onSuccess: () => setIsModalOpen(false),
      });
    }
  };

  const handleDelete = (taskId: string) => {
    setTaskToDelete(taskId);
  };

  const handleConfirmDeleteTask = () => {
    if (!taskToDelete) return;
    const task = tasksData?.pages
      .flatMap((page) => page.items)
      .find((t) => t.taskId === taskToDelete);
    if (!task) return;
    deleteTask.mutate(
      { taskId: task.taskId, etag: task.version },
      {
        onSuccess: () => {
          setTaskToDelete(null);
        },
      }
    );
  };

  const openModalForNew = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openModalForEdit = (task: RoutineTaskDto) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  return (
    <PageLayout>
      <PageHeader 
        title="Zarządzanie zadaniami" 
        description="Planuj leki, posiłki i przypomnienia dla swojego podopiecznego."
        action={
          activeViewTab === 'list' && (
            <Button onClick={openModalForNew} className="w-full sm:w-auto px-6 py-3">
              Dodaj zadanie
            </Button>
          )
        }
      />

      <ButtonTabs
        activeTab={activeViewTab}
        onChange={setActiveViewTab}
        tabs={[
          { id: 'live', label: 'Realizacja zadań', icon: <CalendarClock className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> },
          {
            id: 'list',
            label: (
              <>
                <span className="hidden sm:inline">Zasady realizacji zadań seniora</span>
                <span className="sm:hidden">Zasady zadań</span>
              </>
            ),
            icon: <ListTodo className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          },
        ]}
      />

      {activeViewTab === 'live' && (
        <TaskOccurrencesLive 
          seniorId={seniorId}
        />
      )}

      {activeViewTab === 'list' && (
        <RoutineTasksList
          isLoading={tasksLoading}
          isError={tasksError}
          onRetry={() => refetchTasks()}
          data={tasksData}
          fetchNextPage={fetchNextPage}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onEdit={openModalForEdit}
          onDelete={handleDelete}
        />
      )}

      <RoutineModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
        isLoading={createTask.isPending || updateTask.isPending}
      />

      <ConfirmDialog
        isOpen={Boolean(taskToDelete)}
        onClose={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDeleteTask}
        title="Usuń zadanie"
        description="Czy na pewno chcesz usunąć to zadanie?"
        confirmText="Usuń"
        cancelText="Anuluj"
        variant="danger"
        isLoading={deleteTask.isPending}
      />
    </PageLayout>
  );
}
