import { useId } from 'react';
import { Icon, Text } from '@hito-ds/react';
import { Card } from './Card';

const activityIcons = {
  'call-out': 'general/status-exclamation-circle',
  matching: 'general/lightning',
  outreach: 'communication/message',
  waiting: 'general/clock',
  accepted: 'general/check-filled',
  queued: 'general/clock',
} as const;

export type AgentEvent = {
  id: string;
  status: keyof typeof activityIcons;
  title: string;
  time: string;
  description?: string;
};

export function AgentActivityRow({ event }: { event: AgentEvent }) {
  const description = event.description?.trim();

  return (
    <li className="readyon-activity-row">
      <div className="readyon-activity-header">
        <span className="readyon-activity-icon" data-status={event.status} aria-hidden="true">
          <Icon name={activityIcons[event.status]} size="sm" />
        </span>
        <Text as="span" variant="ui-md">{event.title}</Text>
        <time className="readyon-activity-time" dateTime={event.time}>
          <Text as="span" variant="ui-sm">{event.time}</Text>
        </time>
      </div>
      {description && <Text as="p" variant="body-sm" className="readyon-activity-description">{description}</Text>}
    </li>
  );
}

export function AgentActivityCard({ events }: { events: readonly AgentEvent[] }) {
  const heading = useId();

  return (
    <Card as="article" size="comfortable" className="readyon-activity-card" aria-labelledby={heading}>
      <Text as="h2" variant="heading-sm" id={heading}>Agent activity</Text>
      <ol className="readyon-activity-list" role="list">
        {events.map(event => <AgentActivityRow key={event.id} event={event} />)}
      </ol>
    </Card>
  );
}

export const agentActivity: readonly AgentEvent[] = [
  { id: 'call-out', status: 'call-out', title: 'Call-out received', time: '17:06', description: 'James Reed reported unavailable' },
  { id: 'matching', status: 'matching', title: 'Candidates matched', time: '17:07' },
  { id: 'offer', status: 'outreach', title: 'Offer sent', time: '17:08', description: 'Sent to Sam Lee' },
  { id: 'response', status: 'waiting', title: 'Awaiting response', time: '17:08', description: 'Sam Lee has an open offer' },
];

export function AgentActivityPreview({ events = agentActivity }: { events?: readonly AgentEvent[] } = {}) {
  return (
    <main className="readyon-app-background readyon-shift-preview" data-backdrop="light">
      <AgentActivityCard events={events} />
    </main>
  );
}
