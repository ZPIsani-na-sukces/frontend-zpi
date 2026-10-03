import { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useRoutineTasks } from '../../hooks/queries/useRoutines';
import { useCreateRoutineTask, useUpdateRoutineTask, useDeleteRoutineTask } from '../../hooks/mutations/useRoutines';
import { RoutineModal } from './components/RoutineModal';
import { TaskOccurrencesLive } from './components/TaskOccurrencesLive';
import { RoutineTasksList } from './components/RoutineTasksList';
import { Button } from '../../components/ui/Button';
import type { RoutineTaskDto, SaveRoutineTaskRequest, RoutineType } from '../../types/routines.types';

export function RoutinesContainer() {
  const { activeSenior } = useActiveSenior();
  const seniorId = activeSenior?.senior.userId;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<RoutineTaskDto | null>(null);
  const [activeTab, setActiveTab] = useState<RoutineType | 'all'>('all');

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

  const handleDelete = async (taskId: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć to zadanie?')) {
      await deleteTask.mutateAsync(taskId);
    }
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
    <div className="space-y-8 max-w-7xl mx-auto p-4 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-tight mb-2">Zarządzanie zadaniami</h1>
          <p className="text-lg text-gray-500">Planuj leki, posiłki i przypomnienia dla swojego podopiecznego.</p>
        </div>
        <Button onClick={openModalForNew} className="px-6 py-3">
          Dodaj zadanie
        </Button>
      </div>

      <TaskOccurrencesLive 
        seniorId={seniorId}
      />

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

      <RoutineModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
      />
    </div>
  );
}
