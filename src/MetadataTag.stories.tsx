import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '@hito-ds/react';
import { MetadataTag, type MetadataTagProps } from './MetadataTag';

const meta = {
  title: 'Components/Tag/Metadata',
  component: MetadataTag,
  parameters: { readyOnShowThemeStatus: false },
  args: { label: 'Recommended', leadingIcon: 'general/lightning' },
} satisfies Meta<typeof MetadataTag>;

export default meta;
type Story = StoryObj<typeof meta>;

const placements: ReadonlyArray<{ name: string } & Pick<MetadataTagProps, 'leadingIcon' | 'trailingIcon'>> = [
  { name: 'Label only' },
  { name: 'Leading icon', leadingIcon: 'general/lightning' },
  { name: 'Trailing icon', trailingIcon: 'general/check-filled' },
  { name: 'Both icons', leadingIcon: 'general/lightning', trailingIcon: 'general/check-filled' },
];

export const IconPositions: Story = {
  render: ({ label }) => (
    <div className="readyon-control-section">
      {(['sm', 'md', 'lg', 'xl'] as const).map(appearance => (
        <section key={appearance} className="readyon-control-section" data-ui-appearance={appearance} aria-label={appearance.toUpperCase()}>
          <Text as="h2" variant="heading-sm">{appearance.toUpperCase()}</Text>
          <div className="readyon-library-nav">
            {placements.map(({ name, ...icons }) => (
              <span key={name} role="group" aria-label={name}>
                <MetadataTag label={label} {...icons} />
              </span>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};
