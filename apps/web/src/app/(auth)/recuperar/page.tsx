import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthShell } from '@/components/AuthShell';
import { RecuperarForm } from '@/components/RecuperarForm';

export const metadata: Metadata = { title: 'Recuperar contraseña' };

export default function RecuperarPage() {
  return (
    <AuthShell titulo="Recupera tu contraseña" subtitulo="Te enviaremos un código a tu correo institucional">
      <RecuperarForm />

      <p className="mt-6 text-center text-sm text-mute">
        ¿Ya la recordaste?{' '}
        <Link href="/login" className="font-bold text-brand">
          Ingresa
        </Link>
      </p>
    </AuthShell>
  );
}
