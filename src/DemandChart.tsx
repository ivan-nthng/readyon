import { useId, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { Text } from '@hito-ds/react';
import { chartGeometry, chartLine, nearestChartBucket, type ChartBucket, type ChartSeries } from './chart-geometry';

const series = [{ id: 'demand', label: 'Predicted demand', tone: 'accent' }] satisfies ChartSeries[];
const number = new Intl.NumberFormat('en-US');
const plotWidth = 1000;
const plotHeight = 200;

export function DemandChart({ buckets }: { buckets: readonly ChartBucket[] }) {
  const id = useId();
  const [selectedBucket, setSelectedBucket] = useState<string | null>(null);
  const selectedIndex = buckets.findIndex(bucket => bucket.id === selectedBucket);
  const activeIndex = selectedIndex === -1 ? 0 : selectedIndex;
  const active = buckets[activeIndex];
  const geometry = chartGeometry(buckets, series, undefined, false, plotWidth);
  const bucketValues = buckets.flatMap(bucket => bucket.values.demand == null ? [] : [bucket.values.demand]);
  const total = bucketValues.reduce((sum, value) => sum + value, 0);
  const activeValue = active?.values.demand;
  const activeX = active ? geometry.x(activeIndex) : 0;
  const activeY = activeValue == null ? null : geometry.y(activeValue);
  const ticks = buckets.filter((_, index) => index === 0 || index % 7 === 6);

  function inspectPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.type === 'pointermove' && event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width) return;
    const index = nearestChartBucket((event.clientX - bounds.left) / bounds.width, buckets.length);
    setSelectedBucket(buckets[index]?.id ?? null);
  }

  function inspectKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      setSelectedBucket(null);
      return;
    }
    const next = event.key === 'ArrowRight' ? Math.min(buckets.length - 1, activeIndex + 1)
      : event.key === 'ArrowLeft' ? Math.max(0, activeIndex - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? buckets.length - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    setSelectedBucket(buckets[next]?.id ?? null);
  }

  const runs = geometry.runs('demand');
  return (
    <section aria-labelledby={id + '-title'} className="readyon-demand-chart">
      <div className="readyon-demand-heading">
        <Text as="h3" variant="ui-md" id={id + '-title'}>Predicted Demand</Text>
        {geometry.hasValues && <Text as="span" variant="ui-sm" className="readyon-demand-value">{number.format(total)} hrs</Text>}
      </div>
      {geometry.hasValues ? (
        <>
          <div
            className="readyon-demand-plot"
            role="group" aria-label="Explore daily forecast" aria-describedby={id + '-help'}
            tabIndex={0} onKeyDown={inspectKeyboard} onPointerDown={inspectPointer} onPointerMove={inspectPointer}
          >
            <svg viewBox={`0 0 ${plotWidth} ${plotHeight}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id={id + '-area'} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" className="readyon-demand-area-color" />
                  <stop offset="100%" className="readyon-demand-area-color" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[50, 100, 150].map(y => <line key={y} className="readyon-demand-guide" x1="0" x2={plotWidth} y1={y} y2={y} />)}
              {runs.map(run => {
                const line = chartLine(run);
                const area = `${line} L${run.at(-1)!.x} ${plotHeight} L${run[0].x} ${plotHeight} Z`;
                return <g key={run[0].index}>
                  <path d={area} fill={`url(#${id}-area)`} />
                  <path d={line} className="readyon-demand-line" />
                </g>;
              })}
              <line className="readyon-demand-cursor" x1={activeX} x2={activeX} y1="0" y2={plotHeight} />
            </svg>
            {activeY !== null && (
              <span className="readyon-demand-point" aria-hidden="true"
                style={{ left: `${activeX / plotWidth * 100}%`, top: `${activeY / plotHeight * 100}%` }}
              />
            )}
          </div>
          <div className="readyon-demand-ticks" aria-hidden="true">
            {ticks.map((bucket, index) => <Text key={bucket.id} as="span" variant="label-sm">{index === 0 ? bucket.label : `Wk ${index}`}</Text>)}
          </div>
          <p className="readyon-demand-assistive" id={id + '-help'}>Use the left and right arrows to explore forecast days.</p>
          <output aria-live="polite" className="readyon-demand-readout">
            {active ? `${active.label} · ${activeValue == null ? 'Unavailable' : `${number.format(activeValue)} hrs`}` : ''}
          </output>
        </>
      ) : <Text as="p" variant="body-sm" className="readyon-demand-muted">No demand forecast available.</Text>}
    </section>
  );
}
