import type { ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { AgentActivityPreview } from './AgentActivityCard';
import { LibraryReview } from './LibraryReview';
import { ReadyOnControls } from './ReadyOnControls';
import { StaffingOverviewPreview } from './StaffingOverviewCard';
import { ShiftMatchingPreview } from './ShiftMatchingCard';
import { ThemeRuntime } from './ThemeRuntime';
import './global.css';
const routes: Record<string, ComponentType> = {
  '/library': LibraryReview,
  '/staffing-overview': StaffingOverviewPreview,
  '/shift-matching': ShiftMatchingPreview,
  '/agent-activity': AgentActivityPreview,
};
const App = routes[window.location.pathname] ?? ReadyOnControls;
createRoot(document.getElementById('root')!).render(<ThemeRuntime showStatus={false}><App /></ThemeRuntime>);
