'use client';

import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type QueryParamValue = string | number | boolean | null | undefined;

type UseQueryModalOptions = {
  /** Имя query-параметра в URL (по умолчанию 'modal') */
  paramName?: string;
  /** Использовать replace вместо push при закрытии, чтобы не засорять историю браузера */
  replaceOnClose?: boolean;
};

export function useQueryModal<T extends string = string>(
  modalName: T,
  options: UseQueryModalOptions = {},
) {
  const { paramName = 'modal', replaceOnClose = true } = options;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isOpen = searchParams.get(paramName) === modalName;

  const openModal = useCallback(
    (extraParams?: Record<string, QueryParamValue>) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(paramName, modalName);

      if (extraParams) {
        Object.entries(extraParams).forEach(([key, value]) => {
          if (value === undefined || value === null) {
            params.delete(key);
          } else {
            params.set(key, String(value));
          }
        });
      }

      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [modalName, paramName, pathname, router, searchParams],
  );

  const closeModal = useCallback(
    (keysToRemove: string[] = []) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(paramName);

      keysToRemove.forEach((key) => params.delete(key));

      const query = params.toString();
      const targetUrl = query ? `${pathname}?${query}` : pathname;

      if (replaceOnClose) {
        router.replace(targetUrl, { scroll: false });
      } else {
        router.push(targetUrl, { scroll: false });
      }
    },
    [paramName, pathname, replaceOnClose, router, searchParams],
  );

  return {
    isOpen,
    openModal,
    closeModal,
    searchParams,
  };
}
