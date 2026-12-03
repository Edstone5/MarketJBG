'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, CreditCard, Package, PlusCircle, Store, User, type LucideIcon } from 'lucide-react';

interface Item {
  href: string;
  etiqueta: string;
  icono: LucideIcon;
}

const ITEMS: Item[] = [
  { href: '/mi-emprendimiento', etiqueta: 'Mi emprendimiento', icono: Package },
  { href: '/mi-emprendimiento/productos/nuevo', etiqueta: 'Nuevo producto', icono: PlusCircle },
  { href: '/mi-emprendimiento/estadisticas', etiqueta: 'Estadísticas', icono: BarChart3 },
  { href: '/mi-emprendimiento/editar', etiqueta: 'Editar perfil', icono: Store },
  { href: '/mi-emprendimiento/suscripcion', etiqueta: 'Suscripción', icono: CreditCard },
  { href: '/mi-cuenta', etiqueta: 'Mi cuenta', icono: User },
];

/** «Mi emprendimiento» también queda activo al editar una publicación; el resto, al estar en su ruta. */
function activo(ruta: string, href: string) {
  if (href === '/mi-emprendimiento') {
    return ruta === href || (ruta.startsWith('/mi-emprendimiento/productos/') && !ruta.endsWith('/nuevo'));
  }
  return ruta === href || ruta.startsWith(`${href}/`);
}

/** Navegación del panel del emprendedor: barra lateral azul en escritorio y pestañas deslizables en móvil. */
export function PanelNav() {
  const ruta = usePathname();

  return (
    <>
      <nav
        aria-label="Panel del emprendedor"
        className="hidden w-60 shrink-0 self-start rounded-2xl bg-navy p-4 text-white shadow-sm md:sticky md:top-44 md:block"
      >
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-white/80">Panel del emprendedor</p>
        <ul className="space-y-1">
          {ITEMS.map(({ href, etiqueta, icono: Icono }) => {
            const esActivo = activo(ruta, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={esActivo ? 'page' : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    esActivo ? 'bg-brand text-white shadow' : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <Icono className="h-[18px] w-[18px]" aria-hidden />
                  {etiqueta}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav aria-label="Panel del emprendedor (móvil)" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:hidden">
        {ITEMS.map(({ href, etiqueta }) => {
          const esActivo = activo(ruta, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={esActivo ? 'page' : undefined}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ${
                esActivo ? 'bg-brand text-white' : 'border border-slate-200 bg-white text-ink'
              }`}
            >
              {etiqueta}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
