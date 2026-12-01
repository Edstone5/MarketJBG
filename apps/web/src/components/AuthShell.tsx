import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Logo } from './Logo';

/** Marco de las pantallas de acceso: panel azul con el lema a la izquierda (solo escritorio) y el formulario a la derecha. */
export function AuthShell({
  titulo,
  subtitulo,
  children,
}: {
  titulo: string;
  subtitulo: string;
  children: ReactNode;
}) {
  return (
    <div className="grid min-h-[calc(100dvh-4rem)] md:min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-navy to-brand lg:block">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky/30 blur-3xl" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <Logo tono="oscuro" />
          <div>
            <p className="text-4xl font-extrabold leading-tight">
              La comunidad basadrina,
              <br />
              emprendiendo junta.
            </p>
            <p className="mt-4 max-w-sm text-white/90">
              Acceso exclusivo con tu correo institucional @unjbg.edu.pe.
            </p>
          </div>
          <p className="text-sm text-white/80">Universidad Nacional Jorge Basadre Grohmann · Tacna</p>
        </div>
      </div>

      <main className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Logo className="mb-6 lg:hidden" />
          <Link href="/catalogo" className="mb-6 flex items-center gap-1 text-sm text-mute hover:text-brand">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Volver al catálogo
          </Link>
          <h1 className="text-3xl font-extrabold text-navy">{titulo}</h1>
          <p className="mb-6 mt-1 text-mute">{subtitulo}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
