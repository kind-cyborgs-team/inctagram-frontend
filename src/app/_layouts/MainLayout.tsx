import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export function MainLayout({ children }: Props) {
  return (
    <div>
      <header>{/* Base Header placeholder */}</header>
      <div>
        <aside>{/* Base Sidebar placeholder */}</aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
