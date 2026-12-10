import type { Meta, StoryObj } from '@storybook/react-vite';
import { LibraryReview } from './LibraryReview';

const meta = {
  title: 'App/ReadyOn library',
  component: LibraryReview,
  parameters: { layout: 'fullscreen', readyOnShowThemeStatus: false },
} satisfies Meta<typeof LibraryReview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Components: Story = {};
