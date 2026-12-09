'use client';

import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type QueryValue = string | number;

type UseQueryModalOptions = {
  /** Использовать replace вместо push при закрытии, чтобы не засорять историю браузера */
  replaceOnClose?: boolean;
  /** Дополнительные query-параметры, которые нужно удалить при открытии */
  exclusiveKeys?: string[];
};

type ExtraParams = Record<string, QueryValue | undefined>;

type FixedValueModalReturn = {
  isOpen: boolean;
  paramValue: string | null;
  openModal: (extraParams?: ExtraParams) => void;
  closeModal: (extraKeysToRemove?: string[]) => void;
  searchParams: ReturnType<typeof useSearchParams>;
};

type DynamicValueModalReturn = {
  isOpen: boolean;
  paramValue: string | null;
  openModal: (value: QueryValue, extraParams?: ExtraParams) => void;
  closeModal: (extraKeysToRemove?: string[]) => void;
  searchParams: ReturnType<typeof useSearchParams>;
};

export function useQueryModal(
  paramKey: string,
  expectedValue: QueryValue,
  options?: UseQueryModalOptions,
): FixedValueModalReturn;
export function useQueryModal(
  paramKey: string,
  expectedValue?: undefined,
  options?: UseQueryModalOptions,
): DynamicValueModalReturn;
export function useQueryModal(
  paramKey: string,
  expectedValue?: QueryValue,
  options: UseQueryModalOptions = {},
): FixedValueModalReturn | DynamicValueModalReturn {
  const { replaceOnClose = true, exclusiveKeys = [] } = options;

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentValue = searchParams.get(paramKey);
  const hasNonEmptyValue = currentValue !== null && currentValue !== '';

  const isOpen =
    expectedValue !== undefined ? currentValue === String(expectedValue) : hasNonEmptyValue;

  const openModal = useCallback(
    (valueOrExtra?: QueryValue | ExtraParams, maybeExtra?: ExtraParams) => {
      const isFixedValue = expectedValue !== undefined;

      const nextValue = isFixedValue ? expectedValue : (valueOrExtra as QueryValue | undefined);

      const extraParams = isFixedValue ? (valueOrExtra as ExtraParams | undefined) : maybeExtra;

      if (nextValue === undefined || String(nextValue) === '') return;

      const params = new URLSearchParams(searchParams.toString());

      // 1. Сначала дополнительные параметры
      if (extraParams) {
        Object.entries(extraParams).forEach(([key, val]) => {
          if (val === undefined) {
            params.delete(key);
          } else {
            params.set(key, String(val));
          }
        });
      }

      // 2. Затем удаляем exclusiveKeys
      exclusiveKeys.forEach((key) => params.delete(key));

      // 3. В самом конце устанавливаем основной paramKey
      params.set(paramKey, String(nextValue));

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
    paramValue: hasNonEmptyValue ? currentValue : null,
    openModal,
    closeModal,
    searchParams,
  };
}
