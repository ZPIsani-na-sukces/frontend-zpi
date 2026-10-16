import React from 'react';
import { cn } from '../../lib/utils';

export interface Tab {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className }) => {
  return (
    <div className={cn("inline-flex flex-wrap gap-1 bg-gray-100/80 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 max-w-full overflow-x-auto", className)}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "px-5 py-2 text-label-medium rounded-xl transition-all duration-200 ease-in-out cursor-pointer max-sm:px-3 max-sm:py-1.5 max-sm:text-xs max-sm:rounded-lg shrink-0 sm:shrink",
              isActive 
                ? "bg-white text-primary-700 shadow-sm ring-1 ring-black/5" 
                : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
