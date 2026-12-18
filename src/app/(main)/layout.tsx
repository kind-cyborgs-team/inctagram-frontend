import type { ReactNode } from 'react';
import { MainLayout } from '@/app/_layouts';

export default function Layout({ children }: { children: ReactNode }) {
  return <MainLayout>{children}</MainLayout>;
}
