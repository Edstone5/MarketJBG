'use client';

import Link from 'next/link';
import { Lock, Mail } from 'lucide-react';
import { iniciarSesion, type EstadoFormulario } from '@/lib/actions/auth';
import { useAccion } from '@/lib/useAccion';
import { CampoConIcono } from './CampoConIcono';

const estadoInicial: EstadoFormulario = {};

/** `next`: ruta interna a la que volver tras iniciar sesión (ya validada por la página). */
export function LoginForm({ next }: { next: string }) {
  const [estado, propsFormulario, enviando] = useAccion(iniciarSesion, estadoInicial);

  return (
    <form {...propsFormulario} className="flex flex-col gap-4">
      <input type="hidden" name="next" value={next} />

      <CampoConIcono
        id="email"
        name="email"
        type="email"
        etiqueta="Correo institucional"
        icono={Mail}
        required
        autoComplete="email"
        placeholder="tunombre@unjbg.edu.pe"
      />

      <CampoConIcono
        id="password"
        name="password"
        type="password"
        etiqueta="Contraseña"
        icono={Lock}
        required
        autoComplete="current-password"
      />

      <Link href="/recuperar" className="-mt-2 self-end text-sm font-bold text-brand">
        ¿Olvidaste tu contraseña?
      </Link>

      {estado.error && (
        <p role="alert" className="text-sm text-red-700">
          {estado.error}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="w-full rounded-xl bg-brand px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy disabled:opacity-60"
      >
        {enviando ? 'Ingresando…' : 'Ingresar'}
      </button>
    </form>
  );
}
