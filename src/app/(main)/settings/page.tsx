import { redirect } from 'next/navigation';
import { ProfileAccountPage } from '@/views/profile-account';
import { ProfileDevicesPage } from '@/views/profile-devices';
import { ProfileGeneralPage } from '@/views/profile-general';
import { ProfilePaymentsPage } from '@/views/profile-payments';
import { getFirstQueryParam, type RawSearchParams } from '@/shared/lib/routing';

const VALID_PARTS = ['info', 'devices', 'subscriptions', 'payments'] as const;
type SettingsPart = (typeof VALID_PARTS)[number];

type Props = {
  searchParams: Promise<RawSearchParams>;
};

function getNormalizedPart(value: string | null): SettingsPart | null {
  if (!value || !VALID_PARTS.includes(value as SettingsPart)) {
    return null;
  }
  return value as SettingsPart;
}

const PART_VIEW_MAP: Record<SettingsPart, () => React.JSX.Element> = {
  info: ProfileGeneralPage,
  devices: ProfileDevicesPage,
  subscriptions: ProfileAccountPage,
  payments: ProfilePaymentsPage,
};

export default async function SettingsPage({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const part = getFirstQueryParam(resolvedSearchParams, 'part');
  const activePart = getNormalizedPart(part);

  if (!activePart) {
    redirect('/settings?part=info');
  }

  const ActiveSection = PART_VIEW_MAP[activePart];

  return (
    <main>
      <h1>Настройки</h1>
      <p>
        Активный таб: <strong>{activePart}</strong>
      </p>
      <ActiveSection />
    </main>
  );
}
