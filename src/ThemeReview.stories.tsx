import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Text } from '@hito-ds/react';
import { ThemeReview } from './ThemeReview';

const meta = {
  title: 'App/ReadyOn theme',
  component: ThemeReview,
} satisfies Meta<typeof ThemeReview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = {};

const layouts = ['responsive', 'fixed'] as const;
const sizes = ['compact', 'comfortable'] as const;
const elevations = ['none', 'raised'] as const;

export const Cards: Story = {
  parameters: { layout: 'fullscreen', readyOnShowThemeStatus: false },
  render: () => (
    <main className="readyon-app-background" data-backdrop="light">
      <div className="readyon-controls">
        {layouts.map(layout => (
          <section className="readyon-control-section" key={layout} aria-label={layout}>
            <Text as="h2" variant="heading-sm">{layout === 'responsive' ? 'Responsive' : 'Fixed'}</Text>
            <div className="readyon-control-tiles">
              {sizes.flatMap(size => elevations.map(elevation => (
                <Card key={size + elevation} layout={layout} size={size} elevation={elevation}>
                  <Text as="h3" variant="ui-md">{size === 'compact' ? 'Compact' : 'Comfortable'}</Text>
                  <Text as="p" variant="body-sm" className="readyon-muted-text">
                    {elevation === 'raised' ? 'Raised' : 'Default elevation'}
                  </Text>
                </Card>
              )))}
            </div>
          </section>
        ))}
      </div>
    </main>
  ),
};
