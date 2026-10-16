import { Button, type ButtonSize } from './Button';
import { cn } from '../../lib/utils';

export interface ButtonTab<T extends string = string> {
  id: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}

export interface ButtonTabsProps<T extends string = string> {
  tabs: readonly ButtonTab<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  className?: string;
  size?: ButtonSize;
  'aria-label'?: string;
}

export function ButtonTabs<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  className,
  size = 'lg',
  'aria-label': ariaLabel,
}: ButtonTabsProps<T>) {
  return (
    <div role="tablist" aria-label={ariaLabel} className={cn('flex gap-1.5 sm:gap-2 overflow-x-auto max-w-full', className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const icon = tab.icon ?? tab.leftIcon;

        return (
          <Button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            variant={isActive ? 'primary' : 'secondary'}
            size={size}
            leftIcon={icon}
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            className="flex-1 min-w-0 max-sm:px-2.5 max-sm:text-xs shrink-0 sm:shrink"
          >
            {tab.label}
          </Button>
        );
      })}
    </div>
  );
}

export { ButtonTabs as MainTabs };
export type { ButtonTabsProps as MainTabsProps, ButtonTab as MainTab };
