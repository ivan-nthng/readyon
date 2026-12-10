import { useId, useState } from 'react';
import { Button, Card, Field, Icon, SearchField, Select, Surface, Text, TextInput } from '@hito-ds/react';

const locations = [
  { value: 'all', label: 'All locations' },
  { value: 'market', label: 'Market Hall' },
  { value: 'station', label: 'Station Café' },
] as const;

const emailExamples = [
  {
    lang: 'en',
    label: 'Email',
    optional: 'Optional',
    placeholder: 'name@example.com',
    hint: 'We will send the receipt here.',
  },
  {
    lang: 'pt-BR',
    label: 'Endereço de e-mail para receber atualizações',
    optional: 'Opcional',
    placeholder: 'nome@exemplo.com',
    hint: 'Enviaremos atualizações sobre a sua reserva para este endereço.',
  },
] as const;

export function ReadyOnControls({ backdrop = 'dark' }: { backdrop?: 'light' | 'dark' }) {
  const titleId = useId();
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');

  return (
    <div className="readyon-app-background" data-backdrop={backdrop}>
      <main className="readyon-controls" aria-labelledby={titleId}>
        <Text as="h1" variant="display-section" id={titleId}>Fields and surfaces</Text>
        <Surface as="section" className="readyon-note readyon-glass" data-effect="gallery-card" aria-label="Elevated field">
          <Text as="h2" variant="heading-sm">Shift note</Text>
          <form onSubmit={event => {
            event.preventDefault();
            setSavedNote(note.trim());
          }}>
            <div className="readyon-note-field">
              <span className="readyon-note-icon" aria-hidden="true">
                <Icon name="controls/edit" size="md" />
              </span>
              <TextInput
                appearance="soft"
                size="xl"
                width="fill"
                aria-label="Note for the team"
                placeholder="Add a note for the team"
                value={note}
                onChange={event => setNote(event.target.value)}
              />
            </div>
            <div className="readyon-control-actions">
              <Button size="lg" className="readyon-button-pill" variant="soft" intent="neutral" onClick={() => setNote('')}>Clear</Button>
              <Button size="lg" type="submit" className="readyon-button-pill" variant="primary" intent="accent">Save note</Button>
            </div>
            {savedNote && <Text as="p" variant="body-sm" role="status">Saved note: {savedNote}</Text>}
          </form>
        </Surface>
        <section className="readyon-control-section" aria-label="Standard fields">
          <Text as="h2" variant="heading-sm">Find a shift</Text>
          <div className="readyon-standard-fields">
            <SearchField aria-label="Search shifts" placeholder="Search shifts" clearLabel="Clear search" appearance="outlined" size="lg" width="fill" />
            <Select label="Location" closeLabel="Close locations" appearance="outlined" size="lg" width="fill" options={locations} defaultValue="all" />
          </div>
        </section>
        <section className="readyon-control-section" aria-label="Email fields">
          <Text as="h2" variant="heading-sm">Email fields</Text>
          <div className="readyon-standard-fields">
            {emailExamples.map(({ lang, label, optional, placeholder, hint }) => (
              <Field key={lang} className="readyon-email-field" lang={lang} label={label} requirementLabel={optional} hint={hint}>
                {({ controlProps }) => (
                  <TextInput {...controlProps} type="email" autoComplete="email" autoCapitalize="none" placeholder={placeholder} appearance="outlined" size="lg" width="fill" />
                )}
              </Field>
            ))}
          </div>
        </section>
        <section className="readyon-control-section" aria-label="Card surfaces">
          <Text as="h2" variant="heading-sm">Shift coverage</Text>
          <div className="readyon-control-tiles">
            <Card className="readyon-control-tile" size="comfortable">
              <Text as="p" variant="ui-md">Morning shift</Text>
              <Text as="p" variant="body-sm" className="readyon-muted-text">Market Hall</Text>
            </Card>
            <Card className="readyon-control-tile" size="comfortable">
              <Text as="p" variant="ui-md">Evening shift</Text>
              <Text as="p" variant="body-sm" className="readyon-muted-text">Station Café</Text>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
