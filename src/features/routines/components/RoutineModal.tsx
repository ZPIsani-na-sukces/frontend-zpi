import { useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Select } from '../../../components/ui/Select';
import type { RoutineTaskDto, SaveRoutineTaskRequest, RoutineType } from '../../../types/routines.types';

interface RoutineModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SaveRoutineTaskRequest) => void;
  task: RoutineTaskDto | null;
  isLoading: boolean;
}

interface RoutineFormProps {
  task: RoutineTaskDto | null;
  onClose: () => void;
  onSave: (data: SaveRoutineTaskRequest) => void;
  isLoading: boolean;
}

function RoutineForm({ task, onClose, onSave, isLoading }: RoutineFormProps) {
  const [type, setType] = useState<RoutineType>(task?.type ?? 'medication');
  const [title, setTitle] = useState(task?.title ?? '');
  const [instructions, setInstructions] = useState(task?.instructions ?? '');
  const [times, setTimes] = useState<string[]>(() =>
    task && task.schedule.times.length > 0
      ? task.schedule.times.map(t => t.substring(0, 5))
      : ['08:00']
  );

  const canSave = Boolean(
    type &&
      title.trim() &&
      instructions.trim() &&
      times.length > 0 &&
      times.every(t => Boolean(t.trim()))
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;

    const today = new Date().toISOString().split('T')[0];
    const formattedTimes = times.map(t => (t.length === 5 ? `${t}:00` : t)).sort();
    
    const payload: SaveRoutineTaskRequest = {
      type,
      title: title.trim(),
      instructions: instructions.trim(),
      startsOn: task ? task.startsOn : today,
      endsOn: null,
      isActive: true,
      schedule: {
        timeZone: 'Europe/Warsaw',
        daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
        times: formattedTimes
      }
    };

    onSave(payload);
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
          required
        />

        <div>
          <label className="block text-label-medium text-on-surface mb-1">
            Godziny przypomnień
            <span aria-hidden="true"> *</span>
          </label>
          <div className="space-y-2">
            {times.map((time, index) => (
              <div key={index} className="flex gap-2 items-center">
                <Input
                  type="time"
                  aria-label="Godzina przypomnienia"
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
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            Anuluj
          </Button>
          <Button 
            type="submit" 
            isLoading={isLoading}
            disabled={!canSave}
            className="w-full sm:w-auto"
          >
            {isLoading ? 'Zapisywanie...' : 'Zapisz'}
          </Button>
        </div>
      </form>
  );
}

export function RoutineModal({ isOpen, onClose, onSave, task, isLoading }: RoutineModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? 'Edytuj zadanie' : 'Dodaj nowe zadanie'}>
      {isOpen && (
        <RoutineForm
          key={task?.taskId ?? 'new'}
          task={task}
          onClose={onClose}
          onSave={onSave}
          isLoading={isLoading}
        />
      )}
    </Modal>
  );
}
