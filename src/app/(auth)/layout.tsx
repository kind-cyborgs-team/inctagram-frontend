import type { ReactNode } from 'react';
import { AuthLayout } from '@/app/_layouts';

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
