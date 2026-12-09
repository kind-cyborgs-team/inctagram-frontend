import { redirect } from 'next/navigation';

export type RawSearchParams = Record<string, string | string[] | undefined>;

export type ModalConflictRule = {
  /** Приоритетный query-параметр (например, 'postId') */
  primaryKey: string;
  /** Конфликтующий параметр, который нужно удалить (например, 'action') */
  conflictingKey: string;
  /** Опциональное конкретное значение конфликтующего параметра (например, 'create') */
  conflictingValue?: string;
};

/**
 * Извлекает первое значение параметра так же, как URLSearchParams.prototype.get(),
 * обеспечивая единую семантику на сервере и клиенте.
 */
export function getFirstQueryParam(searchParams: RawSearchParams, key: string): string | null {
  const raw = searchParams[key];
  if (raw === undefined) return null;
  return Array.isArray(raw) ? (raw[0] ?? null) : raw;
}

/**
 * Универсальная серверная утилита разрешения конфликтов query-параметров.
 * Если primaryKey задан непустым значением и присутствует conflictingKey
 * (с учётом conflictingValue, если указан), удаляет conflictingKey и делает redirect.
 */
export function resolveModalConflict(
  pathname: string,
  searchParams: RawSearchParams,
  rule: ModalConflictRule,
): void {
  const { primaryKey, conflictingKey, conflictingValue } = rule;

  const primaryVal = getFirstQueryParam(searchParams, primaryKey);
  const hasPrimary = primaryVal !== null && primaryVal !== '';

  const conflictVal = getFirstQueryParam(searchParams, conflictingKey);
  const hasConflict =
    conflictingValue !== undefined
      ? conflictVal === conflictingValue
      : conflictVal !== null && conflictVal !== '';

  if (hasPrimary && hasConflict) {
    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (key === conflictingKey || value === undefined) return;

      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, v));
      } else {
        params.set(key, value);
      }
    });

    const query = params.toString();
    redirect(query ? `${pathname}?${query}` : pathname);
  }
}
