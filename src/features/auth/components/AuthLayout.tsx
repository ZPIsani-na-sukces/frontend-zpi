import React from 'react';
import { Outlet } from 'react-router-dom';
import { Card } from '../../../components/ui/Card';
import { ShieldPlus } from 'lucide-react';

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-md mb-6">
          <ShieldPlus className="w-10 h-10 text-on-primary" />
        </div>
        <h2 className="text-center text-heading-h2 text-on-surface">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-center text-body-large text-on-surface/70">
            {subtitle}
          </p>
        )}
      </div>

      <div className="mt-6 sm:mt-8 sm:mx-auto w-full sm:max-w-md">
        <Card className="py-6 sm:py-8 px-4 sm:px-10 shadow-lg">
          {children || <Outlet />}
        </Card>
      </div>
    </div>
  );
};

