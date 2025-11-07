
import React, { useState } from 'react';
import { Lead } from '../types';
import { LeadCard } from './LeadCard';
import { LeadDetailModal } from './LeadDetailModal';
import { LeadsIcon } from './icons';

interface LeadsViewProps {
  leads: Lead[];
}

export const LeadsView: React.FC<LeadsViewProps> = ({ leads }) => {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  if (leads.length === 0) {
    return (
      <div className="text-center py-16">
        <LeadsIcon className="h-12 w-12 mx-auto text-gray-500" />
        <h3 className="mt-2 text-xl font-semibold text-gray-300">No leads generated yet</h3>
        <p className="mt-1 text-md text-gray-400">Use the input above to define your Ideal Customer Profile and generate your first leads.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-200 mb-4 flex items-center">
        <LeadsIcon className="h-6 w-6 mr-3 text-brand-primary" />
        Generated Leads
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onSelect={() => setSelectedLead(lead)} />
        ))}
      </div>
      {selectedLead && (
        <LeadDetailModal lead={selectedLead} onClose={() => setSelectedLead(null)} />
      )}
    </div>
  );
};
