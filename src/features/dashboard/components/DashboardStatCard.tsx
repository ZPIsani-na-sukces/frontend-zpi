import React from 'react';
import { Card } from '../../../components/ui/Card';
import { cn } from '../../../lib/utils';
import { getKeyboardActivationProps } from '../utils/interactive';

export interface DashboardStatCardProps {
  title: string;
  icon: React.ReactNode;
  footer: React.ReactNode;
  onClick?: () => void;
  children: React.ReactNode;
}

export const DashboardStatCard: React.FC<DashboardStatCardProps> = ({
  title,
  icon,
  footer,
  onClick,
  children,
}) => (
  <Card
    shadow="xs"
    className={cn(
      'p-4 sm:p-5 flex flex-col justify-between gap-3',
      onClick && 'cursor-pointer hover:bg-gray-50/80 transition-colors'
    )}
    {...(onClick ? { role: 'button', ...getKeyboardActivationProps(onClick) } : {})}
  >
    <div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-label-medium text-gray-500">{title}</span>
        {icon}
      </div>
      <div className="mt-2">{children}</div>
    </div>

    <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between text-caption text-gray-500">
      {footer}
    </div>
  </Card>
);
