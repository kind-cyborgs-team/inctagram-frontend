'use client';

import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type QueryValue = string | number;

type UseQueryModalOptions = {
  /** Использовать replace вместо push при закрытии, чтобы не засорять историю браузера */
  replaceOnClose?: boolean;
  /** Дополнительные query-параметры, которые нужно удалить при открытии (чтобы не открывать две модалки) */
  exclusiveKeys?: string[];
};

export function useQueryModal(
  paramKey: string,
  expectedValue?: QueryValue,
  options: UseQueryModalOptions = {},
) {
  const { replaceOnClose = true, exclusiveKeys = [] } = options;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentValue = searchParams.get(paramKey);

  const isOpen =
    expectedValue !== undefined ? currentValue === String(expectedValue) : Boolean(currentValue);

  const openModal = useCallback(
    (value?: QueryValue, extraParams?: Record<string, QueryValue | undefined>) => {
      const nextValue = value ?? expectedValue;
      if (nextValue === undefined) return;

      const params = new URLSearchParams(searchParams.toString());

      exclusiveKeys.forEach((key) => params.delete(key));
      params.set(paramKey, String(nextValue));

      if (extraParams) {
        Object.entries(extraParams).forEach(([key, val]) => {
          if (val === undefined) {
            params.delete(key);
          } else {
            params.set(key, String(val));
          }
        });
      }

      const query = params.toString();
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [exclusiveKeys, expectedValue, paramKey, pathname, router, searchParams],
  );

  const closeModal = useCallback(
    (extraKeysToRemove: string[] = []) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(paramKey);
      extraKeysToRemove.forEach((key) => params.delete(key));

      const query = params.toString();
      const targetUrl = query ? `${pathname}?${query}` : pathname;

      if (replaceOnClose) {
        router.replace(targetUrl, { scroll: false });
      } else {
        router.push(targetUrl, { scroll: false });
      }
    },
    [paramKey, pathname, replaceOnClose, router, searchParams],
  );

  return {
    isOpen,
    paramValue: currentValue,
    openModal,
    closeModal,
    searchParams,
  };
}
