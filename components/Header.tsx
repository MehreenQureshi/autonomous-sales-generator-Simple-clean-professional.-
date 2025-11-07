
import React from 'react';
import { TargetIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <TargetIcon className="h-8 w-8 text-brand-primary" />
            <h1 className="ml-3 text-2xl font-bold text-gray-100 tracking-tight">
              ASG-01 <span className="text-gray-400 font-light">Autonomous Sales Generator</span>
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                className="h-9 w-9 rounded-full ring-2 ring-gray-600"
                src="https://picsum.photos/id/237/100/100"
                alt="User avatar"
              />
               <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-gray-900"></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
