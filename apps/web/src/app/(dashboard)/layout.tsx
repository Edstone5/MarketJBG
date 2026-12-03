import type { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { PanelNav } from '@/components/PanelNav';

/** Marco común del panel del emprendedor: cabecera del sitio + navegación del panel + contenido de cada página. */
export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-6 md:flex-row md:gap-6">
        <PanelNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </>
  );
}
