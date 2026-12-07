// Record timestamps arrive without a timezone (e.g. "2026-12-07T02:19:49.470000")
// but they are UTC. Parsing them as-is treats them as local time, which shifts
// every displayed time by the viewer's offset, so mark them as UTC first.
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const HAS_ZONE = /([zZ]|[+-]\d{2}:?\d{2})$/;

export function parseDate(value) {
  if (!value) return null;
  if (value instanceof Date) return value;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (DATE_ONLY.test(trimmed) || HAS_ZONE.test(trimmed)) return new Date(trimmed);
    return new Date(`${trimmed.replace(" ", "T")}Z`);
  }
  return new Date(value);
}