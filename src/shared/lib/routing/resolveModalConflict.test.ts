import { beforeEach, describe, expect, it, vi } from 'vitest';
import { resolveModalConflict } from './resolveModalConflict';

const redirectMock = vi.fn();

vi.mock('next/navigation', () => ({
  redirect: (url: string) => redirectMock(url),
}));

const profileRule = {
  primaryKey: 'postId',
  conflictingKey: 'action',
  conflictingValue: 'create',
};

describe('resolveModalConflict', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('убирает конфликтующий параметр и делает redirect, если задан непустой primaryKey', () => {
    resolveModalConflict(
      '/profile/123',
      {
        postId: '456',
        action: 'create',
        tab: 'posts',
      },
      profileRule,
    );

    expect(redirectMock).toHaveBeenCalledWith('/profile/123?postId=456&tab=posts');
  });

  it('не вызывает redirect при пустом primaryKey или пустом первом элементе массива (синхронно с клиентом)', () => {
    resolveModalConflict(
      '/profile/123',
      {
        postId: ['', '456'],
        action: 'create',
      },
      profileRule,
    );

    expect(redirectMock).not.toHaveBeenCalled();
  });

  it('не вызывает redirect, если конфликтующий параметр имеет другое значение', () => {
    resolveModalConflict(
      '/profile/123',
      {
        postId: '456',
        action: 'edit',
      },
      profileRule,
    );

    expect(redirectMock).not.toHaveBeenCalled();
  });
});
