'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, ShieldCheck, Store, User, type LucideIcon } from 'lucide-react';

interface Enlace {
  href: string;
  etiqueta: string;
  icono: LucideIcon;
  /** Rutas que dejan este enlace marcado como activo. */
  activoEn: string[];
}

interface Props {
  conSesion: boolean;
  esAdmin: boolean;
}

function enlacesDe({ esAdmin }: Props): Enlace[] {
  const enlaces: Enlace[] = [
    { href: '/', etiqueta: 'Inicio', icono: Home, activoEn: ['/'] },
    { href: '/catalogo', etiqueta: 'Catálogo', icono: LayoutGrid, activoEn: ['/catalogo', '/emprendimientos'] },
    { href: '/mi-emprendimiento', etiqueta: 'Vender', icono: Store, activoEn: ['/mi-emprendimiento'] },
  ];
  if (esAdmin) {
    enlaces.push({ href: '/admin', etiqueta: 'Administración', icono: ShieldCheck, activoEn: ['/admin'] });
  }
  return enlaces;
}

function estaActivo(ruta: string, activoEn: string[]) {
  return activoEn.some((base) => (base === '/' ? ruta === '/' : ruta === base || ruta.startsWith(`${base}/`)));
}

/** Segunda fila de la cabecera (solo escritorio): Inicio · Catálogo · Vender · Administración. */
export function NavegacionEscritorio(props: Props) {
  const ruta = usePathname();
  return (
    <nav aria-label="Principal" className="hidden border-t border-slate-100 md:block">
      <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 py-1">
        {enlacesDe(props).map(({ href, etiqueta, icono: Icono, activoEn }) => {
          const activo = estaActivo(ruta, activoEn);
          return (
            <Link
              key={href}
              href={href}
              aria-current={activo ? 'page' : undefined}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium hover:bg-tint hover:text-brand ${
                activo ? 'text-brand' : 'text-ink'
              }`}
            >
              <Icono className="h-[18px] w-[18px]" aria-hidden />
              {etiqueta}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

/** Barra de pestañas fija al pie de la pantalla (solo móvil): el mismo recorrido que en escritorio + la cuenta. */
export function BarraInferior(props: Props) {
  const ruta = usePathname();
  const enlaces: Enlace[] = [
    ...enlacesDe(props),
    {
      href: props.conSesion ? '/mi-cuenta' : '/login',
      etiqueta: props.conSesion ? 'Mi cuenta' : 'Ingresar',
      icono: User,
      activoEn: ['/mi-cuenta', '/login', '/registro'],
    },
  ];
  return (
    <nav
      aria-label="Menú móvil"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-flow-col auto-cols-fr border-t border-slate-200 bg-white pb-1 md:hidden"
    >
      {enlaces.map(({ href, etiqueta, icono: Icono, activoEn }) => {
        const activo = estaActivo(ruta, activoEn);
        return (
          <Link
            key={href}
            href={href}
            aria-current={activo ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
              activo ? 'text-brand' : 'text-mute'
            }`}
          >
            <Icono className="h-[21px] w-[21px]" aria-hidden />
            {etiqueta}
          </Link>
        );
      })}
    </nav>
  );
}
