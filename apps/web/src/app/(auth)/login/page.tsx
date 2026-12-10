import Link from 'next/link';
import { AuthShell } from '@/components/AuthShell';
import { LoginForm } from '@/components/LoginForm';
import { rutaInterna } from '@/lib/rutas';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const next = rutaInterna(typeof params.next === 'string' ? params.next : null);
  const recienRegistrado = params.registrado === '1';
  const falloConfirmacion = params.error === 'confirmacion';

  return (
    <AuthShell titulo="Ingresa a tu cuenta" subtitulo="Usa tu correo institucional UNJBG">
      {recienRegistrado && (
        <p
          role="status"
          className="mb-4 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800"
        >
          Revisa tu correo y abre el enlace de confirmación en este mismo navegador. Si ese correo ya tenía
          una cuenta, no llegará nada: ingresa o usa «¿Olvidaste tu contraseña?».
        </p>
      )}
      {params.restablecida === '1' && (
        <p
          role="status"
          className="mb-4 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800"
        >
          Contraseña actualizada. Ingresa con la nueva.
        </p>
      )}
      {falloConfirmacion && (
        <p role="alert" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          No pudimos confirmar tu correo; el enlace pudo vencer. Si ya lo confirmaste, ingresa; si no,
          vuelve a registrarte.
        </p>
      )}

      <LoginForm next={next} />

      <p className="mt-6 text-center text-sm text-mute">
        ¿No tienes cuenta?{' '}
        <Link href="/registro" className="font-bold text-brand">
          Regístrate
        </Link>
      </p>
    </AuthShell>
  );
}
