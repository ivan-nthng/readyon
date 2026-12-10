import { useId } from 'react';
import { Avatar, Card, Link, Live, ProgressBar, Separator, Text } from '@hito-ds/react';
import { DemandChart } from './DemandChart';
import { staffingOverview, type StaffingOverview } from './staffing-overview-data';

const integers = new Intl.NumberFormat('en-US');
const percentages = new Intl.NumberFormat('en-US', { style: 'percent' });
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 });

export function StaffingOverviewCard({ data }: { data: StaffingOverview }) {
  const id = useId();
  const savingsText = `${dollars.format(data.savings.actual)} of ${dollars.format(data.savings.target)} annual target`;

  return (
    <Card as="article" aria-labelledby={id} size="comfortable" className="readyon-demand-card">
      <header className="readyon-demand-identity">
        <Avatar size="sm" shape="circle" initials={data.initials} decorative className="readyon-demand-avatar" />
        <div>
          <Text as="h2" variant="heading-sm" id={id}>{data.name}</Text>
          <Text as="p" variant="body-sm" className="readyon-demand-muted">{data.role} · {data.property}</Text>
          <Link size="sm" tone="accent" href={`mailto:${data.email}`} className="readyon-demand-contact">{data.email}</Link>
        </div>
        {data.live && <Live className="readyon-demand-live">Live</Live>}
      </header>
      <dl className="readyon-demand-metrics" aria-label="Workforce metrics">
        <div>
          <dt>Employees</dt>
          <dd><Text as="span" variant="ui-md" className="readyon-demand-value">{integers.format(data.employees.total)}</Text></dd>
          <dd className="readyon-demand-delta">
            <span className="readyon-demand-positive" aria-label={`${data.employees.added} added`}>+{integers.format(data.employees.added)}</span>
            <span className="readyon-demand-negative" aria-label={`${data.employees.removed} removed`}>−{integers.format(data.employees.removed)}</span>
          </dd>
        </div>
        <div>
          <dt>Shift Coverage</dt>
          <dd><Text as="span" variant="ui-md" className="readyon-demand-value">{percentages.format(data.shiftCoverage)}</Text></dd>
          <dd className="readyon-demand-muted">Auto-match rate</dd>
        </div>
        <div>
          <dt>Actions by Agents</dt>
          <dd><Text as="span" variant="ui-md" className="readyon-demand-value">{compact.format(data.agentActions)}</Text></dd>
          <dd className="readyon-demand-muted">This week</dd>
        </div>
      </dl>

      <Separator decorative />
      <section className="readyon-demand-section" aria-label="Supply Health">
        <div className="readyon-demand-heading">
          <div className="readyon-demand-grade">
            <Text as="h3" variant="ui-md">Supply Health</Text>
            <Text as="span" variant="ui-sm" className="readyon-demand-value readyon-demand-positive" aria-label={`Grade ${data.supply.grade}`}>{data.supply.grade}</Text>
          </div>
          <Text as="span" variant="ui-sm" className="readyon-demand-value">{data.supply.status}</Text>
        </div>
        <Text as="p" variant="body-sm" className="readyon-demand-muted">{data.supply.detail}</Text>
      </section>

      <Separator decorative />
      <DemandChart buckets={data.demand} />

      <Separator decorative />
      <section className="readyon-demand-section" aria-label="Labor Savings">
        <div className="readyon-demand-heading">
          <Text as="h3" variant="ui-md">Labor Savings</Text>
          <Text as="span" variant="ui-sm" className="readyon-demand-value">{dollars.format(data.savings.actual)}</Text>
        </div>
        <Text as="p" variant="body-sm" className="readyon-demand-muted">Progress to annual target vs. prior year</Text>
        <ProgressBar
          label="Labor savings toward annual target" value={data.savings.actual} max={data.savings.target}
          valueText={savingsText} showHeading={false} thickness="thin" className="readyon-demand-progress"
        />
      </section>
    </Card>
  );
}

export function StaffingOverviewPreview({
  data = staffingOverview,
  backdrop = 'light',
}: {
  data?: StaffingOverview;
  backdrop?: 'light' | 'dark';
}) {
  return (
    <main
      className="readyon-app-background readyon-demand-preview"
      data-backdrop={backdrop}
      data-hito-color-scheme={backdrop}
      aria-label="Staffing overview preview"
    >
      <StaffingOverviewCard data={data} />
    </main>
  );
}
