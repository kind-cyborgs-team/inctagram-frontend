import { redirect } from 'next/navigation';

type RawSearchParams = Record<string, string | string[] | undefined>;

/**
 * Если в URL одновременно заданы postId и action=create,
 * убирает action на стороне сервера и делает редирект.
 */
export function resolveProfileModalConflict(pathname: string, searchParams: RawSearchParams): void {
  const hasPostId = Boolean(searchParams.postId);
  const action = Array.isArray(searchParams.action) ? searchParams.action[0] : searchParams.action;

  if (hasPostId && action === 'create') {
    const params = new URLSearchParams();

    Object.entries(searchParams).forEach(([key, value]) => {
      if (key === 'action' || value === undefined) return;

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
