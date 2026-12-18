type Props = {
  userId: string;
  postId?: string;
  isCreateModalOpen?: boolean;
};

export const ProfilePage = ({ userId, postId, isCreateModalOpen }: Props) => {
  return (
    <main>
      <h1>Профиль пользователя: {userId}</h1>

      {/* Заглушка модалки просмотра поста */}
      {postId && (
        <div style={{ border: '1px solid black', padding: '16px', marginTop: '16px' }}>
          <h2>Модальное окно поста (ID: {postId})</h2>
        </div>
      )}

      {/* Заглушка модалки создания поста */}
      {!postId && isCreateModalOpen && (
        <div style={{ border: '1px solid blue', padding: '16px', marginTop: '16px' }}>
          <h2>Модальное окно создания поста</h2>
        </div>
      )}
    </main>
  );
};
