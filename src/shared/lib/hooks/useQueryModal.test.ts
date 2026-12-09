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

  it('открывает и закрывает модалку по конкретному значению параметра (?action=create)', () => {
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

  it('открывает модалку по любому значению параметра (?postId=456) и удаляет конфликтующие ключи', () => {
    currentSearch = 'action=create&tab=posts';
    const { result } = renderHook(() =>
      useQueryModal('postId', undefined, { exclusiveKeys: ['action'] }),
    );

    expect(result.current.isOpen).toBe(false);

    act(() => {
      result.current.openModal(456);
    });

    expect(pushMock).toHaveBeenCalledWith('/profile/123?tab=posts&postId=456', {
      scroll: false,
    });
  });

  it('определяет isOpen = true и возвращает paramValue при наличии postId в URL', () => {
    currentSearch = 'postId=456';
    const { result } = renderHook(() => useQueryModal('postId'));

    expect(result.current.isOpen).toBe(true);
    expect(result.current.paramValue).toBe('456');
  });
});
