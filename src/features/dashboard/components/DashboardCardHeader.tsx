import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { CardHeader, CardTitle } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';

export interface DashboardCardHeaderProps {
  icon: LucideIcon;
  title: string;
  actionLabel: string;
  onAction: () => void;
}

export const DashboardCardHeader: React.FC<DashboardCardHeaderProps> = ({
  icon: Icon,
  title,
  actionLabel,
  onAction,
}) => (
  <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 sm:pb-4">
    <CardTitle className="text-title-medium sm:text-title-large flex items-center gap-2">
      <Icon className="w-5 h-5 text-gray-500 shrink-0" />
      <span>{title}</span>
    </CardTitle>

    <Button
      variant="text"
      size="sm"
      rightIcon={<ArrowRight className="w-4 h-4" />}
      onClick={onAction}
      className="w-fit"
    >
      {actionLabel}
    </Button>
  </CardHeader>
);

