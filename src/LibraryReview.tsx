import { useRef, useState } from 'react';
import {
  Button, Combobox, Field, InlineMessage, NumberField, RangeSlider, SearchField,
  Text, Textarea, TextInput, Tooltip,
} from '@hito-ds/react';

const locations = [
  { value: 'market', label: 'Market Hall' },
  { value: 'station', label: 'Station Café' },
] as const;

const sections = [
  { id: 'inputs', label: 'Inputs' },
  { id: 'feedback', label: 'Feedback' },
] as const;

function InputReview() {
  return (
    <section className="readyon-library-panel" aria-labelledby="readyon-library-inputs">
      <Text as="h1" variant="display-section" id="readyon-library-inputs">Inputs</Text>
      <div className="readyon-standard-fields">
        <Field label="Work email">
          {({ controlProps }) => (
            <TextInput {...controlProps} type="email" autoComplete="email" placeholder="name@example.com" appearance="outlined" size="lg" width="fill" />
          )}
        </Field>
        <Field label="Search shifts">
          {({ controlProps }) => (
            <SearchField {...controlProps} placeholder="Search by role" clearLabel="Clear search" appearance="outlined" size="lg" width="fill" />
          )}
        </Field>
        <Field label="Staffing target">
          {({ controlProps }) => (
            <NumberField {...controlProps} defaultValue={8} min={0} max={50} step={1} showSteppers decrementLabel="Decrease target" incrementLabel="Increase target" appearance="outlined" size="lg" width="fill" />
          )}
        </Field>
        <Combobox
          label="Location" clearLabel="Clear location" closeLabel="Close locations" emptyLabel="No locations"
          options={locations} placeholder="Search locations" appearance="outlined" size="lg" width="fill"
        />
      </div>
      <Field label="Shift notes" hint="Add any details the next shift needs.">
        {({ controlProps }) => (
          <Textarea {...controlProps} rows={3} placeholder="Add a shift note" appearance="outlined" size="lg" width="fill" />
        )}
      </Field>
      <RangeSlider
        label="Staffing range" beginningHandleLabel="Minimum staff" endHandleLabel="Maximum staff"
        min={0} max={50} step={1} defaultValue={[12, 32]}
      />
    </section>
  );
}

function FeedbackReview() {
  const [messageVisible, setMessageVisible] = useState(true);
  const helpRef = useRef<HTMLButtonElement>(null);
  return (
    <section className="readyon-library-panel" aria-labelledby="readyon-library-feedback">
      <Text as="h1" variant="display-section" id="readyon-library-feedback">Feedback</Text>
      <Tooltip
        trigger={<Button ref={helpRef} variant="secondary" intent="neutral" onClick={() => setMessageVisible(true)}>Shift help</Button>}
        content="Restore the staffing message."
      />
      {messageVisible && (
        <InlineMessage
          intent="info" title="Staffing estimate"
          body="Confirmed assignments may differ from this estimate."
          dismiss={{ label: 'Dismiss staffing message', onDismiss: () => setMessageVisible(false), returnFocusRef: helpRef }}
        />
      )}
      <InlineMessage intent="neutral" body="Shift times use the location’s local time." />
    </section>
  );
}

export function LibraryReview() {
  const [active, setActive] = useState<'inputs' | 'feedback'>('inputs');
  return (
    <div className="readyon-app-background" data-backdrop="light">
      <main className="readyon-controls">
        <nav className="readyon-library-nav" aria-label="Library">
          {sections.map(item => (
            <Button
              key={item.id}
              variant={active === item.id ? 'soft' : 'ghost'}
              intent={active === item.id ? 'accent' : 'neutral'}
              aria-pressed={active === item.id}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </nav>
        {active === 'inputs' ? <InputReview /> : <FeedbackReview />}
      </main>
    </div>
  );
}
