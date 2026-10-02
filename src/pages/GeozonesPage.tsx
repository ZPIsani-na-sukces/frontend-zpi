import React from 'react';
import { GeozonesContainer } from '../features/geozones/GeozonesContainer';

export const GeozonesPage: React.FC = () => {
  return (
    <div className="container mx-auto p-4 md:p-6 max-w-5xl">
      <GeozonesContainer />
    </div>
  );
};
