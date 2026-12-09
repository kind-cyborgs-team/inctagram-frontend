import { render, screen } from '@testing-library/react';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { Typography } from './Typography';
import type { TypographyProps } from './Typography.types';

describe('Typography', () => {
  it('allows omitting as only for the default paragraph element', () => {
    expectTypeOf<{ children: string }>().toExtend<TypographyProps>();
    expectTypeOf<{ as: 'a'; href: string }>().toExtend<TypographyProps<'a'>>();
    expectTypeOf<{ href: string }>().not.toExtend<TypographyProps<'a'>>();
    expectTypeOf<{ children: string }>().not.toExtend<TypographyProps<'h2'>>();
    expectTypeOf<{ ref: TypographyProps<'a'>['ref'] }>().not.toExtend<TypographyProps<'a'>>();
  });

  it('keeps element props correlated with as when the element type is a union', () => {
    expectTypeOf<{ as: 'a'; href: string }>().toExtend<TypographyProps<'p' | 'a'>>();
    expectTypeOf<{
      as: 'p';
      ref: TypographyProps<'a'>['ref'];
    }>().not.toExtend<TypographyProps<'p' | 'a'>>();
  });

  it('keeps heading semantics independent from the visual variant', () => {
    render(
      <Typography as="h2" variant="small">
        Section title
      </Typography>,
    );

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Section title');
  });

  it('forwards link attributes to a real anchor', () => {
    render(
      <Typography as="a" variant="link" href="/profile">
        Profile
      </Typography>,
    );

    expect(screen.getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '/profile');
  });
});
