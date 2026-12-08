import { redirect } from 'next/navigation';

export default function ProfileRedirectPage() {
  // Заглушка авторизации (позже заменится на проверку токена/сессии)
  const isAuth = true;
  const myId = '123';

  if (!isAuth) {
    redirect('/');
  }

  redirect(`/profile/${myId}`);
}
