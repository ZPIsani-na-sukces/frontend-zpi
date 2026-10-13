import React from 'react';

interface PageLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const PageLayout = React.forwardRef<HTMLDivElement, PageLayoutProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <div 
        ref={ref}
        className={`space-y-4 sm:space-y-6 max-w-7xl mx-auto w-full p-0.5 sm:p-1 md:p-2 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
PageLayout.displayName = 'PageLayout';
