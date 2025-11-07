
export enum View {
  Dashboard = 'dashboard',
  Leads = 'leads',
}

export enum LeadStatus {
  Identified = 'Identified',
  Researching = 'Researching',
  OutreachSent = 'Outreach Sent',
  Replied = 'Replied',
  MeetingBooked = 'Meeting Booked',
  Disqualified = 'Disqualified',
}

export interface OutreachStep {
  step: number;
  channel: 'Email' | 'LinkedIn' | 'SMS';
  message: string;
}

export interface Lead {
  id: string;
  name: string;
  title: string;
  company: string;
  summary: string;
  score: number;
  reasonForScore: string;
  outreachSequence: OutreachStep[];
  status: LeadStatus;
}
