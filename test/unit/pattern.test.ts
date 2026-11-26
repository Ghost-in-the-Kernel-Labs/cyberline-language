import { describe, expect, it } from 'vitest';

import { PATTERNS, isPattern } from '#l/leaf/pattern.js';

describe('an EARS pattern', () => {
  it('is one of five, in this order', () => {
    expect(PATTERNS).toEqual(['ubiquitous', 'event-driven', 'state-driven', 'unwanted', 'optional']);
  });

  it('is recognised by name', () => {
    for (const pattern of ['ubiquitous', 'event-driven', 'state-driven', 'unwanted', 'optional']) expect(isPattern(pattern)).toBe(true);
  });

  it('is nothing else', () => {
    for (const other of ['conditional', '', 'Optional', 1, null, undefined, ['optional']]) expect(isPattern(other)).toBe(false);
  });
});
