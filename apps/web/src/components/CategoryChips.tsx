import Link from 'next/link';
import {
  Book,
  Cake,
  GraduationCap,
  LayoutGrid,
  Laptop,
  Palette,
  Printer,
  Shapes,
  Shirt,
  Sparkles,
  Utensils,
  type LucideIcon,
} from 'lucide-react';
import { CATEGORIAS } from '@emprende/core';

const ICONOS: Record<string, LucideIcon> = {
  utensils: Utensils,
  cake: Cake,
  shirt: Shirt,
  laptop: Laptop,
  book: Book,
  'graduation-cap': GraduationCap,
  printer: Printer,
  sparkles: Sparkles,
  palette: Palette,
  shapes: Shapes,
};

function Chip({
  href,
  icon: Icon,
  label,
  activa,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  activa: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={activa ? 'true' : undefined}
      className={`group flex w-32 shrink-0 flex-col items-center rounded-2xl border p-4 shadow-sm transition hover:-translate-y-1 hover:border-brand hover:shadow-lg ${
        activa ? 'border-brand bg-tint' : 'border-slate-100 bg-white'
      }`}
    >
      <span
        className={`grid h-14 w-14 place-items-center rounded-2xl transition ${
          activa ? 'bg-brand text-white' : 'bg-tint text-brand group-hover:bg-brand group-hover:text-white'
        }`}
      >
        <Icon className="h-7 w-7" aria-hidden />
      </span>
      <span
        className={`mt-3 text-center text-sm font-semibold leading-tight ${activa ? 'text-brand' : 'text-ink'}`}
      >
        {label}
      </span>
    </Link>
  );
}

/**
 * Fila deslizable de categorías; la activa se marca según el parámetro `categoria` del catálogo.
 * En el inicio (`marcarActiva={false}`) no hay filtro, así que ninguna aparece seleccionada.
 */
export function CategoryChips({ activa, marcarActiva = true }: { activa?: string; marcarActiva?: boolean }) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 pt-1">
      <Chip href="/catalogo" icon={LayoutGrid} label="Todo" activa={marcarActiva && !activa} />
      {CATEGORIAS.map((categoria) => (
        <Chip
          key={categoria.slug}
          href={`/catalogo?categoria=${categoria.slug}`}
          icon={ICONOS[categoria.icono] ?? Shapes}
          label={categoria.nombre}
          activa={activa === categoria.slug}
        />
      ))}
    </div>
  );
}
