import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

export function AuthLayout({ children }: Props) {
  return (
    <div>
      <header>{/* Base Header placeholder */}</header>
      <main>{children}</main>
    </div>
  );
}
