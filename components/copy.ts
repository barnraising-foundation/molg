// Home page lines approved in the 2026-11-19 reskin. No imports, so `node --test` can load this file directly.

export const headline = (count: number) => `of the way toward the ${count} predictions in Machines of Loving Grace.`;

export const SCORER =
  'Claude, an AI model from Anthropic (the company Dario Amodei runs), does the weekly scoring. Code caps how far a score can move, and every change is logged with its source.';

// Labels shown on the page; the data keeps its own names.
const LABELS: Record<string, string> = { 'Democratic Advantage': 'Democracies Ahead in AI' };
export const label = (title: string) => LABELS[title] ?? title;

const fmt = (iso: string, year: boolean) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    ...(year ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  });

export type Segment = { text: string; iso?: string };

// "Scores last changed <date>." plus, when a later weekly check changed nothing, "The latest weekly check, on <date>, changed nothing."
// lastUpdated comes from data/predictions.json; the check from the newest AUDIT-LOG.md entry.
export function datesLine(lastUpdated: string, check: { date: string; noChanges: boolean } | null): Segment[] {
  const out: Segment[] = [{ text: 'Scores last changed ' }, { text: fmt(lastUpdated, true), iso: lastUpdated }, { text: '.' }];
  if (check && check.noChanges && check.date > lastUpdated) {
    const sameYear = check.date.slice(0, 4) === lastUpdated.slice(0, 4);
    out.push({ text: ' The latest weekly check, on ' }, { text: fmt(check.date, !sameYear), iso: check.date }, { text: ', changed nothing.' });
  }
  return out;
}
