
import React, { useEffect } from 'react';
import { Lead } from '../types';
import { CloseIcon, EmailIcon, LinkedInIcon, SMSIcon, CheckCircleIcon } from './icons';

interface LeadDetailModalProps {
  lead: Lead;
  onClose: () => void;
}

const getChannelIcon = (channel: 'Email' | 'LinkedIn' | 'SMS') => {
  switch (channel) {
    case 'Email':
      return <EmailIcon className="h-5 w-5 text-blue-400" />;
    case 'LinkedIn':
      return <LinkedInIcon className="h-5 w-5 text-sky-400" />;
    case 'SMS':
      return <SMSIcon className="h-5 w-5 text-green-400" />;
    default:
      return null;
  }
};

export const LeadDetailModal: React.FC<LeadDetailModalProps> = ({ lead, onClose }) => {
    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
              onClose();
           }
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
           window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-gray-700 shadow-2xl shadow-brand-primary/10"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-100">{lead.name}</h2>
            <p className="text-md text-gray-400">{lead.title} at <span className="font-semibold text-gray-300">{lead.company}</span></p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column: Lead Info */}
          <div className="md:col-span-1 space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Lead Score</h4>
              <p className="text-4xl font-bold text-brand-primary">{lead.score}/100</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Reason</h4>
              <p className="text-gray-300 mt-1">{lead.reasonForScore}</p>
            </div>
             <div>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Summary</h4>
              <p className="text-gray-300 mt-1">{lead.summary}</p>
            </div>
          </div>

          {/* Right Column: Outreach Sequence */}
          <div className="md:col-span-2">
             <h3 className="text-lg font-bold text-gray-200 mb-4">Personalized Outreach Sequence</h3>
             <div className="space-y-4">
                {lead.outreachSequence.map(step => (
                  <div key={step.step} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700/50">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                            {getChannelIcon(step.channel)}
                            <h4 className="font-bold text-gray-200">Step {step.step}: {step.channel}</h4>
                        </div>
                        <span className="text-xs text-gray-500 px-2 py-1 bg-gray-700 rounded-full">Pending</span>
                    </div>
                    <p className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{step.message}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-700 flex justify-end items-center space-x-4">
             <button className="bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold py-2 px-4 rounded-lg transition-colors">
                Mark as Disqualified
             </button>
             <button className="bg-brand-primary hover:bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg transition-colors flex items-center">
                <CheckCircleIcon className="h-5 w-5 mr-2" />
                Approve & Start Sequence
             </button>
        </div>
      </div>
    </div>
  );
};
