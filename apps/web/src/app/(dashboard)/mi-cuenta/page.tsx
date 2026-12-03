import { redirect } from 'next/navigation';
import { EliminarCuentaBoton } from '@/components/EliminarCuentaBoton';
import { createClient } from '@/lib/supabase/server';
import { cerrarSesion } from '@/lib/actions/auth';

export default async function MiCuentaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login?next=/mi-cuenta');

  return (
    <>
      <main className="w-full max-w-2xl">
        <h1 className="mb-6 text-2xl font-extrabold text-navy">Mi cuenta</h1>

        <div className="mb-6 rounded-2xl border border-slate-100 bg-white shadow-sm p-4">
          <p className="text-sm text-mute">Correo institucional</p>
          <p className="text-base font-medium text-ink">{user.email}</p>
        </div>

        <form action={cerrarSesion} className="mb-8">
          <button
            type="submit"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
          >
            Cerrar sesión
          </button>
        </form>

        <div className="rounded-xl border border-red-200 p-4">
          <h2 className="mb-1 text-sm font-semibold text-ink">Zona de peligro</h2>
          <p className="mb-3 text-sm text-mute">
            Eliminar tu cuenta borra tu perfil, tu emprendimiento, tus productos y tu historial
            de pagos. Consulta la{' '}
            <a href="/privacidad" className="text-primary-700 underline">
              Política de Privacidad
            </a>{' '}
            para más detalles.
          </p>
          <EliminarCuentaBoton />
        </div>
      </main>
    </>
  );
}
