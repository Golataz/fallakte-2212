import type { ReactNode } from 'react';
import { SystemHeader } from './SystemHeader';
import { SystemFooter } from './SystemFooter';
import './Shell.css';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <SystemHeader />
      <main className="shell__main">{children}</main>
      <SystemFooter />
    </div>
  );
}
