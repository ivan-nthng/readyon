import type { Meta, StoryObj } from '@storybook/react-vite';
import { StaffingOverviewPreview } from './StaffingOverviewCard';
import { staffingOverview } from './staffing-overview-data';

const meta = {
  title: 'App/Staffing overview',
  component: StaffingOverviewPreview,
  parameters: { layout: 'fullscreen', readyOnShowThemeStatus: false },
  args: { data: staffingOverview },
} satisfies Meta<typeof StaffingOverviewPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PredictedDemand: Story = {};

export const DarkBackdrop: Story = { args: { backdrop: 'dark' } };
