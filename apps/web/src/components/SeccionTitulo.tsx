import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/** Encabezado de sección del diseño: título grande, subtítulo y, opcionalmente, un enlace «Ver todo». */
export function SeccionTitulo({
  titulo,
  subtitulo,
  href,
  enlace = 'Ver todo',
}: {
  titulo: string;
  subtitulo?: string;
  href?: string;
  enlace?: string;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-extrabold text-navy">{titulo}</h2>
        {subtitulo && <p className="text-sm text-mute">{subtitulo}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline"
        >
          {enlace}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
