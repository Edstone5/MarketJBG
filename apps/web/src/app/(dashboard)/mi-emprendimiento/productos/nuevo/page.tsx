import { redirect } from 'next/navigation';
import { ProductoForm } from '@/components/ProductoForm';
import { createClient } from '@/lib/supabase/server';
import { obtenerMiEmprendimiento } from '@emprende/db';

export default async function NuevoProductoPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login?next=/mi-emprendimiento/productos/nuevo');

  const emprendimiento = await obtenerMiEmprendimiento(supabase, user.id);
  if (!emprendimiento) redirect('/mi-emprendimiento');

  return (
    <>
      <main className="w-full max-w-3xl">
        <h1 className="mb-6 text-2xl font-extrabold text-navy">Nuevo producto</h1>
        <ProductoForm emprendimientoId={emprendimiento.id} />
      </main>
    </>
  );
}
