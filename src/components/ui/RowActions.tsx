import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { Button } from './Button';

export interface RowActionsProps {
  onEdit: () => void;
  onDelete: () => void;
  editLabel?: string;
  deleteLabel?: string;
}

export const TableRowActions: React.FC<RowActionsProps> = ({
  onEdit,
  onDelete,
  editLabel = 'Edytuj',
  deleteLabel = 'Usuń',
}) => (
  <div className="flex items-center justify-end gap-1">
    <button
      type="button"
      onClick={onEdit}
      aria-label={editLabel}
      title={editLabel}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-primary-600 transition-colors cursor-pointer"
    >
      <Edit className="w-5 h-5" />
    </button>
    <button
      type="button"
      onClick={onDelete}
      aria-label={deleteLabel}
      title={deleteLabel}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
    >
      <Trash2 className="w-5 h-5" />
    </button>
  </div>
);

export const CardRowActions: React.FC<RowActionsProps> = ({
  onEdit,
  onDelete,
  editLabel = 'Edytuj',
  deleteLabel = 'Usuń',
}) => (
  <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-gray-100">
    <Button
      variant="secondary"
      size="sm"
      leftIcon={<Edit className="w-4 h-4" />}
      onClick={onEdit}
      className="flex-1 sm:flex-initial"
    >
      {editLabel}
    </Button>
    <Button
      variant="danger"
      size="sm"
      leftIcon={<Trash2 className="w-4 h-4" />}
      onClick={onDelete}
      className="flex-1 sm:flex-initial"
    >
      {deleteLabel}
    </Button>
  </div>
);

