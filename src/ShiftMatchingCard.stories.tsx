import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@hito-ds/react';
import { Card } from './Card';
import { ShiftMatchingPreview } from './ShiftMatchingCard';

const meta = {
  title: 'App/Shift matching',
  component: ShiftMatchingPreview,
  parameters: { layout: 'fullscreen', readyOnShowThemeStatus: false },
} satisfies Meta<typeof ShiftMatchingPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Coverage: Story = {};
export const DarkBackdrop: Story = {
  args: { backdrop: 'dark' },
  parameters: { readyOnScheme: 'dark' },
};

export const PaddingModes: Story = {
  render: () => (
    <main className="readyon-app-background" data-backdrop="light">
      <div className="readyon-controls readyon-control-tiles">
        <Card size="comfortable" padding="default"><Text as="p">Default padding</Text></Card>
        <Card size="comfortable" padding="none">
          <header className="readyon-shift-heading"><Text as="p">Padding owned by the header</Text></header>
        </Card>
      </div>
    </main>
  ),
};
