import React from 'react';

interface PageLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const PageLayout = React.forwardRef<HTMLDivElement, PageLayoutProps>(
  ({ children, className = '', ...props }, ref) => {
    return (
      <div 
        ref={ref}
        className={`space-y-6 max-w-7xl mx-auto p-4 md:p-8 ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);
PageLayout.displayName = 'PageLayout';
