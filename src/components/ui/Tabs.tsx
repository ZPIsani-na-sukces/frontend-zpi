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
    <div className={cn("inline-flex flex-wrap gap-1 bg-gray-100/80 p-1.5 rounded-2xl mb-6", className)}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "px-5 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ease-in-out",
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
