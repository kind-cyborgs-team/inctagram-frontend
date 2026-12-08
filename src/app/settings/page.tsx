import { redirect } from 'next/navigation';

const VALID_PARTS = ['info', 'devices', 'subscriptions', 'payments'] as const;

type Props = {
  searchParams: Promise<{ part?: string }>;
};

export default async function SettingsPage({ searchParams }: Props) {
  const { part } = await searchParams;

  if (!part || !VALID_PARTS.includes(part as (typeof VALID_PARTS)[number])) {
    redirect('/settings?part=info');
  }

  return (
    <main>
      <h1>Настройки</h1>
      <p>
        Активный таб: <strong>{part}</strong>
      </p>
    </main>
  );
}
