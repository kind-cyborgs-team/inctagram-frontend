import { redirect } from 'next/navigation';

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ postId?: string; action?: string }>;
};

export default async function UserProfilePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { postId, action } = await searchParams;

  // Серверная проверка: убираем action, если переданы оба параметра
  if (postId && action === 'create') {
    redirect(`/profile/${id}?postId=${postId}`);
  }

  return (
    <main>
      <h1>Профиль пользователя: {id}</h1>

      {/* Заглушка модалки просмотра поста */}
      {postId && (
        <div style={{ border: '1px solid black', padding: '16px', marginTop: '16px' }}>
          <h2>Модальное окно поста (ID: {postId})</h2>
        </div>
      )}

      {/* Заглушка модалки создания поста */}
      {!postId && action === 'create' && (
        <div style={{ border: '1px solid blue', padding: '16px', marginTop: '16px' }}>
          <h2>Модальное окно создания поста</h2>
        </div>
      )}
    </main>
  );
}
