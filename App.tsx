
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Lead, LeadStatus, View } from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { LeadsView } from './components/LeadsView';
import { ICPInput } from './components/ICPInput';
import { generateLeads as generateLeadsService } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<View>(View.Dashboard);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const generateLeads = useCallback(async (icp: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const newLeads = await generateLeadsService(icp);
      const leadsWithStatus = newLeads.map(lead => ({
        ...lead,
        id: crypto.randomUUID(),
        status: LeadStatus.Identified,
      }));
      setLeads(prevLeads => [...leadsWithStatus, ...prevLeads]);
      setView(View.Leads);
    } catch (err) {
      setError('Failed to generate leads. Please check your prompt and API key.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const renderView = () => {
    switch (view) {
      case View.Dashboard:
        return <DashboardView leads={leads} />;
      case View.Leads:
        return <LeadsView leads={leads} />;
      default:
        return <DashboardView leads={leads} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 font-sans">
      <Sidebar view={view} setView={setView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-800/50 p-4 sm:p-6 lg:p-8">
          <ICPInput onGenerate={generateLeads} isLoading={isLoading} />
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative my-4" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          <div className="mt-6">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
