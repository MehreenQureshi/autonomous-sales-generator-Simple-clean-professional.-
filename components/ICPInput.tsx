
import React, { useState } from 'react';
import { SparklesIcon, LoadingIcon } from './icons';

interface ICPInputProps {
  onGenerate: (icp: string) => void;
  isLoading: boolean;
}

export const ICPInput: React.FC<ICPInputProps> = ({ onGenerate, isLoading }) => {
  const [icp, setIcp] = useState<string>('VP of Engineering at Series B SaaS companies in North America with 50-200 employees');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (icp.trim() && !isLoading) {
      onGenerate(icp);
    }
  };

  return (
    <div className="bg-gray-800/60 p-4 rounded-xl border border-gray-700/50 shadow-lg">
      <form onSubmit={handleSubmit}>
        <label htmlFor="icp-input" className="block text-sm font-medium text-gray-300 mb-2">
          Define Ideal Customer Profile (ICP)
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="icp-input"
            type="text"
            value={icp}
            onChange={(e) => setIcp(e.target.value)}
            placeholder="e.g., CTOs at FinTech startups in Europe with recent funding..."
            className="flex-grow bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-2.5 text-gray-200 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-200"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !icp.trim()}
            className="flex items-center justify-center bg-brand-primary hover:bg-brand-secondary text-white font-bold py-2.5 px-6 rounded-lg transition duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {isLoading ? (
              <>
                <LoadingIcon className="animate-spin h-5 w-5 mr-3" />
                Generating...
              </>
            ) : (
              <>
                <SparklesIcon className="h-5 w-5 mr-2" />
                Generate Leads
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
