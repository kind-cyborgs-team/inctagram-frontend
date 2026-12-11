import { redirect } from 'next/navigation';
import { ProfilePage } from '@/views/profile';

type RawSearchParams = Record<string, string | string[] | undefined>;

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<RawSearchParams>;
};

function getFirstParam(searchParams: RawSearchParams, key: string): string | undefined {
  const value = searchParams[key];
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

export default async function UserProfilePage({ params, searchParams }: Props) {
  const [{ id }, resolvedSearchParams] = await Promise.all([params, searchParams]);

  const rawPostId = getFirstParam(resolvedSearchParams, 'postId');
  const postId = rawPostId && rawPostId !== '' ? rawPostId : undefined;
  const action = getFirstParam(resolvedSearchParams, 'action');

  // Серверная проверка: убираем action, если переданы оба параметра
  if (postId && action === 'create') {
    const nextParams = new URLSearchParams();

    Object.entries(resolvedSearchParams).forEach(([key, value]) => {
      if (key === 'action' || value === undefined) return;

      if (Array.isArray(value)) {
        value.forEach((v) => nextParams.append(key, v));
      } else {
        nextParams.set(key, value);
      }
    });

    const query = nextParams.toString();
    const encodedId = encodeURIComponent(id);
    redirect(query ? `/profile/${encodedId}?${query}` : `/profile/${encodedId}`);
  }

  return (
    <ProfilePage userId={id} postId={postId} isCreateModalOpen={!postId && action === 'create'} />
  );
}
