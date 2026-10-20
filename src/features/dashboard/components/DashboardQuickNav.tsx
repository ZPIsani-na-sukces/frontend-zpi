import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { QUICK_NAV_ITEMS } from '../constants';
import { getKeyboardActivationProps } from '../utils/interactive';

export interface DashboardQuickNavProps {
  onNavigate: (path: string) => void;
}

export const DashboardQuickNav: React.FC<DashboardQuickNavProps> = ({ onNavigate }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
    {QUICK_NAV_ITEMS.map(({ id, title, description, path, icon: Icon }) => (
      <Card
        key={id}
        shadow="xs"
        role="link"
        {...getKeyboardActivationProps(() => onNavigate(path))}
        className="p-4 cursor-pointer hover:bg-gray-50/80 transition-colors flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-gray-500" />
          </div>
          <div className="min-w-0">
            <h3 className="text-label-large font-bold text-gray-900 truncate">{title}</h3>
            <p className="text-body-small text-gray-500 truncate">{description}</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
      </Card>
    ))}
  </div>
);
