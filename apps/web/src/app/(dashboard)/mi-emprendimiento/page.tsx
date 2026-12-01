import Link from 'next/link';
import { redirect } from 'next/navigation';
import { PlusCircle } from 'lucide-react';
import { EmprendimientoForm } from '@/components/EmprendimientoForm';
import { ProductoAcciones } from '@/components/ProductoAcciones';
import { createClient } from '@/lib/supabase/server';
import { estadoEfectivo, ETIQUETAS_TIPO_PRODUCTO, formatearFecha } from '@emprende/core';
import { obtenerMiEmprendimiento } from '@emprende/db';

const ETIQUETAS_ESTADO: Record<string, { texto: string; clase: string }> = {
  activo: { texto: 'Activo', clase: 'bg-green-100 text-green-700' },
  pendiente: { texto: 'Pendiente de pago', clase: 'bg-amber-100 text-amber-800' },
  vencido: { texto: 'Suscripción vencida', clase: 'bg-red-100 text-red-700' },
  suspendido: { texto: 'Suspendido', clase: 'bg-slate-200 text-ink' },
};

export default async function MiEmprendimientoPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login?next=/mi-emprendimiento');

  const emprendimiento = await obtenerMiEmprendimiento(supabase, user.id);
  // Un negocio 'activo' cuya suscripción ya terminó se muestra (y se trata) como vencido.
  const estado = emprendimiento
    ? estadoEfectivo(emprendimiento.estado, emprendimiento.activo_hasta)
    : null;

  return (
    <>
      <main className="w-full max-w-3xl">
        {!emprendimiento ? (
          <>
            <h1 className="mb-1 text-2xl font-extrabold text-navy">
              Crea tu perfil comercial
            </h1>
            <p className="mb-6 text-sm text-mute">
              Este será el perfil público de tu negocio en el catálogo. Podrás publicar
              productos después de crearlo.
            </p>
            <EmprendimientoForm />
          </>
        ) : (
          <>
            {/* Los accesos a editar perfil, estadísticas, suscripción y cuenta están en la navegación del panel. */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-navy to-brand p-6 text-white">
              <div>
                <p className="text-sm text-white/90">Tu emprendimiento</p>
                <h1 className="text-2xl font-extrabold">{emprendimiento.nombre}</h1>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${
                    ETIQUETAS_ESTADO[estado ?? 'pendiente']?.clase ?? ''
                  }`}
                >
                  {ETIQUETAS_ESTADO[estado ?? 'pendiente']?.texto ?? estado}
                </span>
                {estado === 'activo' && (
                  <span className="ml-2 text-xs text-white/90">
                    Suscripción vigente hasta el {formatearFecha(emprendimiento.activo_hasta)}
                  </span>
                )}
              </div>
              <Link
                href="/mi-emprendimiento/productos/nuevo"
                className="flex items-center gap-1.5 rounded-xl bg-warn px-4 py-2.5 text-sm font-bold text-ink shadow-sm transition hover:bg-accent-400"
              >
                <PlusCircle className="h-4 w-4" aria-hidden />
                Nuevo producto
              </Link>
            </div>

            {estado === 'suspendido' && (
              <p className="mb-6 rounded-lg border border-slate-300 bg-slate-100 p-4 text-sm text-ink">
                Tu emprendimiento está suspendido y no aparece en el catálogo. Escríbenos para revisar
                tu caso.
              </p>
            )}
            {(estado === 'pendiente' || estado === 'vencido') && (
              <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                {estado === 'vencido'
                  ? 'Tu suscripción venció y tu emprendimiento ya no aparece en el catálogo público. '
                  : 'Tu emprendimiento aún no aparece en el catálogo público. '}
                Reporta tu pago de suscripción por Yape en la sección{' '}
                <Link href="/mi-emprendimiento/suscripcion" className="font-semibold underline">
                  Suscripción
                </Link>{' '}
                y un administrador lo validará.
              </p>
            )}

            <h2 className="mb-3 text-lg font-bold text-navy">
              Mis productos ({emprendimiento.productos?.length ?? 0})
            </h2>
            {emprendimiento.productos && emprendimiento.productos.length > 0 ? (
              <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                {emprendimiento.productos.map((producto) => (
                  <li
                    key={producto.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-3"
                  >
                    <div>
                      <span className="text-sm font-medium text-ink">{producto.nombre}</span>
                      <span className="ml-2 text-xs text-mute">
                        {ETIQUETAS_TIPO_PRODUCTO[producto.tipo]}
                      </span>
                      {!producto.disponible && (
                        <span className="ml-2 rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-ink">
                          Oculto
                        </span>
                      )}
                      <p className="text-sm text-mute">S/ {producto.precio}</p>
                    </div>
                    <ProductoAcciones
                      producto={{ id: producto.id, nombre: producto.nombre, disponible: producto.disponible }}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-mute">
                Todavía no publicaste productos.
              </p>
            )}
          </>
        )}
      </main>
    </>
  );
}
