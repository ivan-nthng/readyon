import type { Meta, StoryObj } from '@storybook/react-vite';
import { ReadyOnControls } from './ReadyOnControls';

const meta = {
  title: 'App/ReadyOn controls',
  component: ReadyOnControls,
  parameters: { layout: 'fullscreen', readyOnShowThemeStatus: false },
} satisfies Meta<typeof ReadyOnControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = { name: 'Dark backdrop' };
export const LightBackdrop: Story = { name: 'Light backdrop', args: { backdrop: 'light' } };
