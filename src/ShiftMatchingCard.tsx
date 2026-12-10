import { useId, useState } from 'react';
import { Button, Dialog, Icon, Text } from '@hito-ds/react';
import { Card } from './Card';
import { MetadataTag } from './MetadataTag';

const statuses = {
  replacement: { label: 'Needs replacement', icon: 'general/status-exclamation-circle' },
  awaiting: { label: 'Awaiting response', icon: 'general/clock' },
  confirmed: { label: 'Confirmed', icon: 'general/check-filled' },
} as const;

type Interval = {
  id: string;
  time: string;
  assignment: string;
  status: keyof typeof statuses;
  detail: string;
};

const intervals: readonly Interval[] = [
  { id: 'e5', time: '17:00–18:00', assignment: 'Wayfinding · E5', status: 'replacement', detail: 'A replacement is needed for this interval.' },
  { id: 'e3', time: '18:00–19:00', assignment: 'Info desk · E3', status: 'awaiting', detail: 'The offer was sent to Sam Lee at 17:08.' },
  { id: 'e2', time: '19:00–20:00', assignment: 'Guest services · E2', status: 'confirmed', detail: 'The assigned team member accepted the replacement.' },
];

export function ShiftMatchingCard({ items }: { items: readonly Interval[] }) {
  const headingId = useId();
  const [selected, setSelected] = useState<Interval | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <Card as="article" size="comfortable" padding="none" className="readyon-shift-card" aria-labelledby={headingId}>
      <header className="readyon-shift-heading">
        <div>
          <Text as="h2" variant="heading-sm" id={headingId}>Shift matching</Text>
          <Text as="p" variant="body-sm" className="readyon-shift-muted">TD Garden · East sector</Text>
        </div>
        <MetadataTag label="Bruins home game" />
      </header>

      <ul className="readyon-shift-intervals">
        {items.map(interval => {
          const status = statuses[interval.status];
          return (
            <li key={interval.id}>
              <button
                type="button"
                className="readyon-shift-row"
                aria-haspopup="dialog"
                onClick={() => {
                  setSelected(interval);
                  setOpen(true);
                }}
              >
                <span className="readyon-shift-status-icon" data-status={interval.status} aria-hidden="true">
                  <Icon name={status.icon} size="sm" />
                </span>
                <span className="readyon-shift-assignment">
                  <Text as="span" variant="ui-md">{interval.time}</Text>
                  <Text as="span" variant="body-sm" className="readyon-shift-muted">{interval.assignment}</Text>
                </span>
                <Text as="span" variant="ui-sm" className="readyon-shift-row-status">{status.label}</Text>
                <Icon name="arrows/basic/right" size="sm" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      {selected && (
        <Dialog
          open={open}
          onDismiss={() => setOpen(false)}
          onAfterClose={() => setSelected(null)}
          title={selected.assignment}
          description={selected.time + ' · TD Garden'}
        >
          <Dialog.Header />
          <Dialog.Body>
            <Text as="p" variant="ui-md">{statuses[selected.status].label}</Text>
            <Text as="p" variant="body-sm">{selected.detail}</Text>
          </Dialog.Body>
          <Dialog.Footer className="readyon-shift-dialog-actions">
            <Button type="button" variant="primary" intent="accent" onClick={() => setOpen(false)}>Done</Button>
          </Dialog.Footer>
        </Dialog>
      )}
    </Card>
  );
}

export function ShiftMatchingPreview({ backdrop = 'light' }: { backdrop?: 'light' | 'dark' } = {}) {
  return (
    <main className="readyon-app-background readyon-shift-preview" data-backdrop={backdrop}>
      <ShiftMatchingCard items={intervals} />
    </main>
  );
}
