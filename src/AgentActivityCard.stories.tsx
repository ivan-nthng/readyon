import type { Meta, StoryObj } from '@storybook/react-vite';
import { AgentActivityPreview, agentActivity } from './AgentActivityCard';

const meta = {
  title: 'App/Agent activity',
  component: AgentActivityPreview,
  parameters: { layout: 'fullscreen', readyOnShowThemeStatus: false },
  args: { events: agentActivity },
} satisfies Meta<typeof AgentActivityPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Timeline: Story = {};
