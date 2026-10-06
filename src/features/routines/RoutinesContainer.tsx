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
import { CalendarClock, ListTodo } from 'lucide-react';
import type { RoutineTaskDto, SaveRoutineTaskRequest, RoutineType } from '../../types/routines.types';

import { PageLayout } from '../../components/layout/PageLayout';

export function RoutinesContainer() {
  const { activeSenior } = useActiveSenior();
  const seniorId = activeSenior?.senior.userId;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<RoutineTaskDto | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<RoutineType | 'all'>('all');
  const [activeViewTab, setActiveViewTab] = useState<'live' | 'list'>('live');

  const { data: tasksData, isLoading: tasksLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useRoutineTasks(seniorId, activeTab === 'all' ? undefined : activeTab, true);
  
  const createTask = useCreateRoutineTask(seniorId!);
  const updateTask = useUpdateRoutineTask(seniorId!);
  const deleteTask = useDeleteRoutineTask(seniorId!);

  if (!seniorId) {
    return <div className="text-gray-500">Wybierz seniora, aby zarządzać zadaniami.</div>;
  }

  const handleSaveTask = async (data: SaveRoutineTaskRequest) => {
    if (editingTask) {
      await updateTask.mutateAsync({ taskId: editingTask.taskId, data });
    } else {
      await createTask.mutateAsync(data);
    }
  };

  const handleDelete = (taskId: string) => {
    setTaskToDelete(taskId);
  };

  const handleConfirmDeleteTask = () => {
    if (!taskToDelete) return;
    deleteTask.mutate(taskToDelete, {
      onSuccess: () => {
        setTaskToDelete(null);
      },
    });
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
            <Button onClick={openModalForNew} className="px-6 py-3">
              Dodaj zadanie
            </Button>
          )
        }
      />

      <div className="flex gap-2">
        <Button
          variant={activeViewTab === 'live' ? 'primary' : 'secondary'}
          size="lg"
          leftIcon={<CalendarClock className="w-5 h-5" />}
          onClick={() => setActiveViewTab('live')}
          className="flex-1"
        >
          Realizacja zadań
        </Button>
        <Button
          variant={activeViewTab === 'list' ? 'primary' : 'secondary'}
          size="lg"
          leftIcon={<ListTodo className="w-5 h-5" />}
          onClick={() => setActiveViewTab('list')}
          className="flex-1"
        >
          Zasady realizacji zadań seniora
        </Button>
      </div>

      {activeViewTab === 'live' && (
        <TaskOccurrencesLive 
          seniorId={seniorId}
        />
      )}

      {activeViewTab === 'list' && (
        <RoutineTasksList
          isLoading={tasksLoading}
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
