import { describe, expect, it } from 'vitest';

describe('TypeScript smoke test', () => {
  it('evaluates a typed function', () => {
    const add = (left: number, right: number): number => left + right;

    expect(add(2, 3)).toBe(5);
  });
});
