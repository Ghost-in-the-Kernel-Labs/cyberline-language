/** The five sentence patterns of EARS (VISION.md, section 7.1). */
export const PATTERNS = ['ubiquitous', 'event-driven', 'state-driven', 'unwanted', 'optional'] as const;

export type Pattern = (typeof PATTERNS)[number];

/** Whether a value is one of PATTERNS: isPattern('event-driven') is true; isPattern('conditional') and isPattern(1) are false. */
export function isPattern(value: unknown): value is Pattern {
  return (PATTERNS as readonly unknown[]).includes(value);
}
