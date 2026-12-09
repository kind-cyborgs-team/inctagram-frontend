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
  usePathname: () => '/profile',
  useSearchParams: () => new URLSearchParams(currentSearch),
}));

describe('useQueryModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentSearch = '';
  });

  it('возвращает isOpen = false, если параметр modal не совпадает', () => {
    currentSearch = 'modal=edit-profile';
    const { result } = renderHook(() => useQueryModal('create-post'));

    expect(result.current.isOpen).toBe(false);
  });

  it('возвращает isOpen = true, если параметр modal совпадает', () => {
    currentSearch = 'modal=create-post';
    const { result } = renderHook(() => useQueryModal('create-post'));

    expect(result.current.isOpen).toBe(true);
  });

  it('открывает модалку и сохраняет существующие query-параметры', () => {
    currentSearch = 'tab=posts';
    const { result } = renderHook(() => useQueryModal('view-post'));

    act(() => {
      result.current.openModal({ postId: 42 });
    });

    expect(pushMock).toHaveBeenCalledWith('/profile?tab=posts&modal=view-post&postId=42', {
      scroll: false,
    });
  });

  it('закрывает модалку и удаляет указанные дополнительные параметры', () => {
    currentSearch = 'tab=posts&modal=view-post&postId=42';
    const { result } = renderHook(() => useQueryModal('view-post'));

    act(() => {
      result.current.closeModal(['postId']);
    });

    expect(replaceMock).toHaveBeenCalledWith('/profile?tab=posts', { scroll: false });
  });
});
