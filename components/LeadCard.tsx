
import React from 'react';
import { Lead } from '../types';

interface LeadCardProps {
  lead: Lead;
  onSelect: () => void;
}

const ScoreBadge: React.FC<{ score: number }> = ({ score }) => {
  const getScoreColor = () => {
    if (score >= 80) return 'bg-green-500/20 text-green-300 border-green-500/30';
    if (score >= 60) return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    return 'bg-red-500/20 text-red-300 border-red-500/30';
  };

  return (
    <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full border ${getScoreColor()}`}>
      Score: {score}
    </div>
  );
};


export const LeadCard: React.FC<LeadCardProps> = ({ lead, onSelect }) => {
  return (
    <div 
      onClick={onSelect}
      className="bg-gray-800/60 rounded-xl border border-gray-700/50 p-5 relative overflow-hidden cursor-pointer transition-all duration-300 hover:border-brand-primary hover:shadow-2xl hover:shadow-brand-primary/10 hover:-translate-y-1"
    >
      <ScoreBadge score={lead.score} />
      <div className="flex items-center space-x-4">
        <img className="h-12 w-12 rounded-full" src={`https://i.pravatar.cc/150?u=${lead.id}`} alt={lead.name} />
        <div>
          <h3 className="text-lg font-bold text-gray-100">{lead.name}</h3>
          <p className="text-sm text-gray-400">{lead.title}</p>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-md font-semibold text-gray-300">{lead.company}</p>
        <p className="text-sm text-gray-400 mt-2 line-clamp-3">
          {lead.summary}
        </p>
      </div>
    </div>
  );
};
