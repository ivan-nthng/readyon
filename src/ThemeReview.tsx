import { useState } from 'react';
import { Button, Card, Link, Menu, Text } from '@hito-ds/react';

function ShiftMenu({ comfortable = false }: { comfortable?: boolean }) {
  const [open, setOpen] = useState(false);
  const [notifyTeam, setNotifyTeam] = useState(true);
  const title = comfortable ? 'Comfortable' : 'Compact';

  return (
    <Menu
      open={open}
      onOpenChange={setOpen}
      onAction={id => {
        if (id === 'notify') setNotifyTeam(checked => !checked);
      }}
      trigger={
        <Button variant="ghost" intent="neutral" size={comfortable ? 'lg' : 'md'} trailingIcon="arrows/basic/down">
          {title} shift actions
        </Button>
      }
      label={`${title} shift actions`}
      size="md"
      className={comfortable ? 'readyon-menu readyon-menu-comfortable' : 'readyon-menu'}
      items={[
        { id: 'edit', label: 'Edit shift', icon: 'controls/edit' },
        { id: 'duplicate', label: 'Duplicate shift', icon: 'controls/copy' },
        { id: 'export', label: 'Export schedule', icon: 'general/download', disabled: true },
        { id: 'separator', separator: true },
        { id: 'notify', label: 'Notify team', checked: notifyTeam },
      ]}
    />
  );
}

const glassEffects = [
  ['gallery-card', 'Gallery card'],
  ['product-glass', 'Product glass'],
  ['navigation-link', 'Navigation link'],
  ['navigation-tag', 'Navigation and tag'],
  ['menu-scrim', 'Menu scrim'],
  ['consent-scrim', 'Consent scrim'],
] as const;

const buttonExamples = [
  { label: 'Continue', variant: 'primary', intent: 'accent' },
  { label: 'Confirm', variant: 'primary', intent: 'neutral' },
  { label: 'Cancel', variant: 'soft', intent: 'neutral' },
  { label: 'Learn more', variant: 'soft', intent: 'accent' },
  { label: 'Approve', variant: 'soft', intent: 'success' },
  { label: 'Remove', variant: 'soft', intent: 'destructive' },
] as const;

export function ThemeReview() {
  return (
    <section className="readyon-theme-review" aria-labelledby="theme-review-title">
      <Text as="h2" variant="heading-lg" id="theme-review-title">ReadyOn theme</Text>
      <Card size="comfortable">
        <Text as="h3" variant="heading-sm">Shift actions</Text>
        <div className="readyon-theme-controls">
          <ShiftMenu />
          <ShiftMenu comfortable />
        </div>
        <div className="readyon-button-shapes" aria-label="Button shapes">
          {[
            { label: 'Rounded', className: 'readyon-button-review-rounded' },
            { label: 'Pill', className: 'readyon-button-pill' },
          ].map(shape => (
            <div key={shape.label}>
              <Text as="h4" variant="ui-md">{shape.label}</Text>
              {buttonExamples.map(({ label, variant, intent }) => (
                <Button key={label} size="lg" className={shape.className} variant={variant} intent={intent}>
                  {label}
                </Button>
              ))}
            </div>
          ))}
        </div>
        <div className="readyon-theme-controls">
          <Link href="#theme-review-title">View shift details</Link>
          <Link href="#theme-review-title" trailingIcon="arrows/basic/right">View schedule</Link>
          <Link href="https://readyon.ai/" external>ReadyOn website</Link>
        </div>
        <Text as="p" variant="body-sm" className="readyon-muted-text readyon-body-xs">Shift times are shown in local time.</Text>
      </Card>
      <Text as="h3" variant="heading-sm">Background blur</Text>
      <div className="readyon-glass-grid">
        {glassEffects.map(([id, label]) => (
          <figure key={id}>
            <div className="readyon-glass-backdrop" aria-hidden="true">
              <div className="readyon-glass" data-effect={id} />
            </div>
            <Text as="small" variant="technical-sm">{label}</Text>
          </figure>
        ))}
      </div>
    </section>
  );
}
