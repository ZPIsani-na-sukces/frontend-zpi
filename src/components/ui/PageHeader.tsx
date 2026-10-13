import React from 'react';
import { cn } from '../../lib/utils';

export interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, action, className }) => {
  return (
    <div className={cn("flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8", className)}>
      <div className="max-w-2xl">
        <h1 className="text-headline-medium sm:text-headline-large text-on-surface mb-1 sm:mb-2">
          {title}
        </h1>
        {description && (
          <p className="text-body-medium sm:text-body-large text-on-surface-variant text-gray-500">
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className="shrink-0 w-full sm:w-auto mt-1 sm:mt-0 flex sm:justify-end">
          {action}
        </div>
      )}
    </div>
  );
};

