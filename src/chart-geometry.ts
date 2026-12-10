// Reused from SAAVI packages/design-system/src/components/Chart/chart-geometry.ts.
/** Drawing coordinates only. Callers own the observations, order, units and domain. */
export type ChartBucket = { id: string; label: string; dateLabel: string; values: Readonly<Record<string, number | null>> };
export type ChartSeries = { id: string; label: string; tone: "info" | "neutral" | "success" | "accent"; stroke?: "solid" | "dashed"; weight?: "thin" | "normal" };
export type ChartSelection = { bucketId: string; seriesId: string };
export type PlotPoint = { x: number; y: number; index: number; value: number };

export function chartGeometry(buckets: readonly ChartBucket[], series: readonly ChartSeries[], domain?: readonly [number, number], columns = false, width = 1000) {
  if (new Set(buckets.map(p => p.id)).size !== buckets.length || new Set(series.map(s => s.id)).size !== series.length)
    throw new Error("Chart bucket and series IDs must be unique.");
  const values = buckets.flatMap(p => series.flatMap(s => p.values[s.id] == null ? [] : [p.values[s.id]!]));
  if (values.some(v => !Number.isFinite(v))) throw new Error("Chart observations must be finite numbers or null.");
  const min = domain?.[0] ?? Math.min(0, ...values);
  let max = domain?.[1] ?? Math.max(0, ...values);
  if (!domain && min === max) max = min + 1;
  if (!Number.isFinite(min) || !Number.isFinite(max) || min >= max || values.some(v => v < min || v > max))
    throw new Error("Chart domain must contain every supplied observation.");
  const magnitude = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const y = (value: number) => 200 * (1 - (value / magnitude - min / magnitude) / (max / magnitude - min / magnitude));
  const x = (i: number) => columns ? (i + 0.5) / buckets.length * width : buckets.length === 1 ? width / 2 : i / (buckets.length - 1) * width;
  const runs = (id: string): PlotPoint[][] => {
    const result: PlotPoint[][] = []; let run: PlotPoint[] = [];
    buckets.forEach((p, index) => {
      const value = p.values[id];
      if (value == null) { if (run.length) result.push(run); run = []; }
      else run.push({ x: x(index), y: y(value), index, value });
    });
    if (run.length) result.push(run);
    return result;
  };
  return { min, max, x, y, zero: Math.max(0, Math.min(200, y(0))), runs, hasValues: values.length > 0 };
}

const coordinate = (value: number) => Number(value.toFixed(4));
/** Midpoint cubic controls stay between adjacent observed values; a null always splits runs. */
export function chartLine(run: readonly PlotPoint[]) {
  return run.map((p, i) => {
    if (!i) return `M${coordinate(p.x)} ${coordinate(p.y)}`;
    const previous = run[i - 1], middle = coordinate((previous.x + p.x) / 2);
    return `C${middle} ${coordinate(previous.y)} ${middle} ${coordinate(p.y)} ${coordinate(p.x)} ${coordinate(p.y)}`;
  }).join(" ");
}

export function nearestChartBucket(fraction: number, count: number, columns = false) {
  if (!count) return -1;
  return Math.max(0, Math.min(count - 1, columns ? Math.floor(fraction * count) : Math.round(fraction * (count - 1))));
}
