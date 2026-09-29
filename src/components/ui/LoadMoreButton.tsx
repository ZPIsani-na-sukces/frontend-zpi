import React from 'react';
import { Button } from './Button';

export interface LoadMoreButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  label?: string;
  loadingLabel?: string;
}

export const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({
  onClick,
  disabled = false,
  isLoading = false,
  label = 'Pokaż więcej',
  loadingLabel = 'Ładowanie...'
}) => {
  return (
    <div className="mt-4 flex justify-center">
      <Button 
        onClick={onClick} 
        disabled={disabled || isLoading} 
        variant="secondary"
        size="sm"
      >
        {isLoading ? loadingLabel : label}
      </Button>
    </div>
  );
};
