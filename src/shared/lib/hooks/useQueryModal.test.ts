import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useQueryModal } from './useQueryModal';

const pushMock = vi.fn();
const replaceMock = vi.fn();
let currentSearch = '';

vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: pushMock,
    replace: replaceMock,
  }),
  usePathname: () => '/profile/123',
  useSearchParams: () => new URLSearchParams(currentSearch),
}));

describe('useQueryModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentSearch = '';
  });

  it('открывает и закрывает модалку с фиксированным значением (?action=create)', () => {
    currentSearch = 'action=create';
    const { result } = renderHook(() =>
      useQueryModal('action', 'create', { exclusiveKeys: ['postId'] }),
    );

    expect(result.current.isOpen).toBe(true);

    act(() => {
      result.current.closeModal();
    });

    expect(replaceMock).toHaveBeenCalledWith('/profile/123', { scroll: false });
  });

  it('не позволяет extraParams перезаписать основной paramKey или вернуть exclusiveKeys', () => {
    currentSearch = 'action=create&tab=posts';
    const { result } = renderHook(() =>
      useQueryModal('postId', undefined, { exclusiveKeys: ['action'] }),
    );

    act(() => {
      result.current.openModal(456, {
        postId: 999,
        action: 'create',
        extra: 'ok',
      });
    });

    expect(pushMock).toHaveBeenCalledWith('/profile/123?tab=posts&postId=456&extra=ok', {
      scroll: false,
    });
  });

  it('считает модалку закрытой при пустом или первом пустом повторяющемся параметре (?postId=&postId=456)', () => {
    currentSearch = 'postId=&postId=456';
    const { result } = renderHook(() => useQueryModal('postId'));

    expect(result.current.isOpen).toBe(false);
    expect(result.current.paramValue).toBeNull();
  });

  it('определяет isOpen = true при непустом значении postId', () => {
    currentSearch = 'postId=456';
    const { result } = renderHook(() => useQueryModal('postId'));

    expect(result.current.isOpen).toBe(true);
    expect(result.current.paramValue).toBe('456');
  });
});
