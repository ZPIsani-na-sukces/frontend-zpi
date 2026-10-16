import { useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Select } from '../../../components/ui/Select';
import type { RoutineTaskDto, SaveRoutineTaskRequest, RoutineType } from '../../../types/routines.types';

interface RoutineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SaveRoutineTaskRequest) => Promise<void>;
  task: RoutineTaskDto | null;
}

interface RoutineFormProps {
  task: RoutineTaskDto | null;
  onClose: () => void;
  onSave: (data: SaveRoutineTaskRequest) => Promise<void>;
}

function RoutineForm({ task, onClose, onSave }: RoutineFormProps) {
  const [type, setType] = useState<RoutineType>(task?.type ?? 'medication');
  const [title, setTitle] = useState(task?.title ?? '');
  const [instructions, setInstructions] = useState(task?.instructions ?? '');
  const [times, setTimes] = useState<string[]>(() =>
    task && task.schedule.times.length > 0
      ? task.schedule.times.map(t => t.substring(0, 5))
      : ['08:00']
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || times.length === 0) return;

    setIsSubmitting(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const formattedTimes = times.map(t => (t.length === 5 ? `${t}:00` : t)).sort();
      
      const payload: SaveRoutineTaskRequest = {
        type,
        title,
        instructions,
        startsOn: task ? task.startsOn : today,
        endsOn: null,
        isActive: true,
        schedule: {
          timeZone: 'Europe/Warsaw',
          daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
          times: formattedTimes
        }
      };

      await onSave(payload);
      onClose();
    } catch (error) {
      console.error('Failed to save task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const typeOptions = [
    { value: 'medication', label: 'Leki' },
    { value: 'meal', label: 'Posiłek' },
    { value: 'hydration', label: 'Nawodnienie' }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Typ zadania"
          value={type}
          onChange={(e) => setType(e.target.value as RoutineType)}
          options={typeOptions}
          required
        />

        <Input
          label="Tytuł zadania"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="np. Aspiryna, Obiad"
          required
        />

        <Input
          label="Szczegółowe instrukcje"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder="np. Jedna tabletka po posiłku"
        />

        <div>
          <label className="block text-label-medium text-on-surface mb-1">Godziny przypomnień</label>
          <div className="space-y-2">
            {times.map((time, index) => (
              <div key={index} className="flex gap-2 items-center">
                <Input
                  type="time"
                  value={time}
                  onChange={(e) => {
                    const newTimes = [...times];
                    newTimes[index] = e.target.value;
                    setTimes(newTimes);
                  }}
                  required
                />
                {times.length > 1 && (
                  <Button 
                    type="button" 
                    variant="danger" 
                    size="sm"
                    className="shrink-0"
                    onClick={() => {
                      const newTimes = times.filter((_, i) => i !== index);
                      setTimes(newTimes);
                    }}
                  >
                    Usuń
                  </Button>
                )}
              </div>
            ))}
          </div>
          <Button
            type="button"
            variant="text"
            onClick={() => setTimes([...times, '12:00'])}
            className="mt-2 text-primary"
          >
            + Dodaj kolejną godzinę
          </Button>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 pt-4 w-full">
          <Button 
            type="button" 
            variant="secondary" 
            onClick={onClose} 
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            Anuluj
          </Button>
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? 'Zapisywanie...' : 'Zapisz'}
          </Button>
        </div>
      </form>
  );
}

export function RoutineModal({ isOpen, onClose, onSave, task }: RoutineModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? 'Edytuj zadanie' : 'Dodaj nowe zadanie'}>
      {isOpen && (
        <RoutineForm
          key={task?.taskId ?? 'new'}
          task={task}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </Modal>
  );
}
