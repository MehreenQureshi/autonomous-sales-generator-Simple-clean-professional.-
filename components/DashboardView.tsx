
import React from 'react';
import { Lead } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AnalyticsIcon, ChartIcon, CheckCircleIcon } from './icons';

interface DashboardViewProps {
  leads: Lead[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700/50 flex items-center space-x-4">
    <div className="bg-gray-700/50 p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-100">{value}</p>
    </div>
  </div>
);

export const DashboardView: React.FC<DashboardViewProps> = ({ leads }) => {
  const meetingsBooked = leads.filter(l => l.status === 'Meeting Booked').length;
  const outreachSent = leads.filter(l => l.status === 'Outreach Sent' || l.status === 'Replied' || l.status === 'Meeting Booked').length;
  const replyRate = outreachSent > 0 ? ((leads.filter(l => l.status === 'Replied' || l.status === 'Meeting Booked').length / outreachSent) * 100).toFixed(1) : '0.0';

  const scoreData = [
    { name: 'Score 80-100', count: leads.filter(l => l.score >= 80).length },
    { name: 'Score 60-79', count: leads.filter(l => l.score >= 60 && l.score < 80).length },
    { name: 'Score < 60', count: leads.filter(l => l.score < 60).length },
  ];

  const statusData = [
    { name: 'Identified', value: leads.filter(l => l.status === 'Identified').length },
    { name: 'Outreach Sent', value: leads.filter(l => l.status === 'Outreach Sent').length },
    { name: 'Replied', value: leads.filter(l => l.status === 'Replied').length },
    { name: 'Meeting Booked', value: leads.filter(l => l.status === 'Meeting Booked').length },
  ];
  
  const COLORS = ['#3498DB', '#F1C40F', '#2ECC71', '#00A8FF'];


  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-200 mb-4 flex items-center">
        <AnalyticsIcon className="h-6 w-6 mr-3 text-brand-primary" />
        Performance Dashboard
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard title="Leads Generated" value={leads.length.toString()} icon={<ChartIcon className="h-6 w-6 text-brand-primary" />} />
        <StatCard title="Meetings Booked" value={meetingsBooked.toString()} icon={<CheckCircleIcon className="h-6 w-6 text-status-green" />} />
        <StatCard title="Reply Rate" value={`${replyRate}%`} icon={<ChartIcon className="h-6 w-6 text-status-yellow" />} />
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Lead Score Distribution</h3>
          {leads.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={scoreData}>
                <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} />
                <Legend />
                <Bar dataKey="count" fill="#00A8FF" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-gray-400 text-center py-20">Generate leads to see score distribution.</p>}
        </div>
        <div className="bg-gray-800/60 p-6 rounded-xl border border-gray-700/50">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Lead Status Funnel</h3>
          {leads.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={110}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #4B5563' }} />
            </PieChart>
          </ResponsiveContainer>
           ) : <p className="text-gray-400 text-center py-20">Generate leads to see status funnel.</p>}
        </div>
      </div>
    </div>
  );
};
