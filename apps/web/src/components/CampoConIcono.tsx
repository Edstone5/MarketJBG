import type { ComponentProps } from 'react';
import type { LucideIcon } from 'lucide-react';

/** Campo de formulario con su etiqueta y un icono a la izquierda (diseño de Figma Make). */
export function CampoConIcono({
  id,
  etiqueta,
  icono: Icono,
  ...input
}: { id: string; etiqueta: string; icono: LucideIcon } & ComponentProps<'input'>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {etiqueta}
      </label>
      <div className="relative">
        <Icono className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" aria-hidden />
        <input
          id={id}
          {...input}
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-ink outline-none placeholder:text-mute focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
      </div>
    </div>
  );
}
