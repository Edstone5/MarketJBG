'use client';

import Link from 'next/link';
import { Lock, Mail, User } from 'lucide-react';
import { AuthShell } from '@/components/AuthShell';
import { CampoConIcono } from '@/components/CampoConIcono';
import { registrarse, type EstadoFormulario } from '@/lib/actions/auth';
import { useAccion } from '@/lib/useAccion';
import { DOMINIO_INSTITUCIONAL } from '@emprende/core';

const estadoInicial: EstadoFormulario = {};

export default function RegistroPage() {
  const [estado, propsFormulario, enviando] = useAccion(registrarse, estadoInicial);

  return (
    <AuthShell titulo="Crea tu cuenta" subtitulo={`Exclusivo para correos ${DOMINIO_INSTITUCIONAL}`}>
      <form {...propsFormulario} className="flex flex-col gap-4">
        <CampoConIcono
          id="nombreCompleto"
          name="nombreCompleto"
          type="text"
          etiqueta="Nombre completo"
          icono={User}
          required
          minLength={3}
        />

        <CampoConIcono
          id="email"
          name="email"
          type="email"
          etiqueta="Correo institucional"
          icono={Mail}
          required
          autoComplete="email"
          placeholder={`tunombre${DOMINIO_INSTITUCIONAL}`}
        />

        <CampoConIcono
          id="password"
          name="password"
          type="password"
          etiqueta="Contraseña"
          icono={Lock}
          required
          minLength={8}
          autoComplete="new-password"
        />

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
          {enviando ? 'Creando cuenta…' : 'Crear cuenta'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-mute">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-bold text-brand">
          Ingresa
        </Link>
      </p>
    </AuthShell>
  );
}
