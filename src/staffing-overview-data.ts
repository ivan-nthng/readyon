import type { ChartBucket } from './chart-geometry';

export type StaffingOverview = {
  name: string;
  initials: string;
  role: string;
  property: string;
  email: string;
  live: boolean;
  employees: { total: number; added: number; removed: number };
  shiftCoverage: number;
  agentActions: number;
  supply: { grade: string; status: string; detail: string };
  demand: readonly ChartBucket[];
  savings: { actual: number; target: number };
};

const hours = [
  365, 480, 510, 725, 805, 535, 420,
  390, 505, 580, 790, 890, 595, 470,
  430, 510, 615, 850, 930, 580, 445,
  440, 535, 650, 845, 890, 570, 450,
];

const dates = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export const staffingOverview: StaffingOverview = {
  name: 'Maya Silva',
  initials: 'MS',
  role: 'Staffing lead',
  property: 'Harborline Hotel',
  email: 'maya@harborline.example',
  live: true,
  employees: { total: 2140, added: 28, removed: 12 },
  shiftCoverage: 0.98,
  agentActions: 11300,
  supply: {
    grade: 'A',
    status: 'Well-staffed & ready',
    detail: 'Forecast coverage is on target across rooms, dining and guest services.',
  },
  demand: hours.map((value, index) => {
    const date = new Date(Date.UTC(2026, 11, 8 + index));
    return {
      id: date.toISOString().slice(0, 10),
      label: index === 0 ? 'Today' : dates.format(date),
      dateLabel: dates.format(date),
      values: { demand: value },
    };
  }),
  savings: { actual: 1800000, target: 2400000 },
};
