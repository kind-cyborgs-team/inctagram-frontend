import { ProfilePage } from '@/views/profile';
import {
  type RawSearchParams,
  getFirstQueryParam,
  resolveModalConflict,
} from '@/shared/lib/routing';

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<RawSearchParams>;
};

export default async function UserProfilePage({ params, searchParams }: Props) {
  const [{ id }, resolvedSearchParams] = await Promise.all([params, searchParams]);

  const postId = getFirstQueryParam(resolvedSearchParams, 'postId') || undefined;
  const action = getFirstQueryParam(resolvedSearchParams, 'action');

  resolveModalConflict(`/profile/${encodeURIComponent(id)}`, resolvedSearchParams, {
    primaryKey: 'postId',
    conflictingKey: 'action',
    conflictingValue: 'create',
  });

  return (
    <ProfilePage userId={id} postId={postId} isCreateModalOpen={!postId && action === 'create'} />
  );
}
