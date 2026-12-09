import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resolveProfileModalConflict } from './resolveModalConflict';

const redirectMock = vi.fn();

vi.mock('next/navigation', () => ({
  redirect: (url: string) => redirectMock(url),
}));

describe('resolveProfileModalConflict', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('убирает action=create и делает redirect, если одновременно передан postId', () => {
    resolveProfileModalConflict('/profile/123', {
      postId: '456',
      action: 'create',
      tab: 'posts',
    });

    expect(redirectMock).toHaveBeenCalledWith('/profile/123?postId=456&tab=posts');
  });

  it('не вызывает redirect, если передан только postId', () => {
    resolveProfileModalConflict('/profile/123', { postId: '456' });

    expect(redirectMock).not.toHaveBeenCalled();
  });

  it('не вызывает redirect, если передан только action=create', () => {
    resolveProfileModalConflict('/profile/123', { action: 'create' });

    expect(redirectMock).not.toHaveBeenCalled();
  });
});
ё;
