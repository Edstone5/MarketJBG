import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { BadgeCheck } from 'lucide-react';
import { CATEGORIAS } from '@emprende/core';
import { obtenerEmprendimientoPorId } from '@emprende/db';
import { BotonWhatsApp } from '@/components/BotonWhatsApp';
import { Navbar } from '@/components/Navbar';
import { RegistrarVisita } from '@/components/RegistrarVisita';
import { Footer } from '@/components/Footer';
import { ProductCard, type ProductoCatalogo } from '@/components/ProductCard';
import { SeccionTitulo } from '@/components/SeccionTitulo';
import { createClient } from '@/lib/supabase/server';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const metadata: Metadata = { title: 'Emprendimiento' };

/** Perfil público de un emprendimiento: lo ve cualquiera mientras su suscripción esté vigente (lo decide la base de datos). */
export default async function EmprendimientoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();

  const supabase = await createClient();
  let emprendimiento: Awaited<ReturnType<typeof obtenerEmprendimientoPorId>>;
  try {
    emprendimiento = await obtenerEmprendimientoPorId(supabase, id);
  } catch {
    notFound();
  }

  const categoria = CATEGORIAS.find((c) => c.slug === emprendimiento.categoria_slug);
  const productos: ProductoCatalogo[] = (emprendimiento.productos ?? [])
    .filter((producto) => producto.disponible)
    .map((producto) => ({
      id: producto.id,
      tipo: producto.tipo,
      nombre: producto.nombre,
      precio: producto.precio,
      imagenes: producto.imagenes ?? [],
      emprendimiento: { id: emprendimiento.id, nombre: emprendimiento.nombre, logo_url: emprendimiento.logo_url },
    }));

  const mensaje = encodeURIComponent(`Hola, vi "${emprendimiento.nombre}" en MarketJBG y me interesa 🙂`);
  const linkWhatsapp = `https://wa.me/${emprendimiento.whatsapp.replace(/\D/g, '')}?text=${mensaje}`;

  return (
    <>
      <Navbar />
      <RegistrarVisita tipo="perfil" emprendimientoId={emprendimiento.id} />
      <main className="flex-1">
        {/* Portada decorativa: los emprendimientos no tienen foto de portada propia. */}
        <div className="h-40 bg-gradient-to-br from-navy via-brand to-brand2 md:h-56" aria-hidden />
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-4">
          <section className="relative -mt-14 flex flex-col gap-5 rounded-3xl bg-white p-6 shadow-lg sm:flex-row sm:items-end">
            <div className="relative -mt-16 h-28 w-28 shrink-0 overflow-hidden rounded-3xl border-4 border-white bg-tint shadow-lg">
              {emprendimiento.logo_url && (
                <Image src={emprendimiento.logo_url} alt="" fill sizes="7rem" className="object-cover" />
              )}
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <h1 className="flex flex-wrap items-center gap-2 text-3xl font-extrabold text-navy">
                {emprendimiento.nombre}
                <span className="inline-flex items-center gap-1 text-brand2">
                  <BadgeCheck className="h-4 w-4" aria-hidden />
                  <span className="text-xs font-semibold text-brand">Verificado</span>
                </span>
              </h1>
              {categoria && <p className="text-sm font-semibold text-brand">{categoria.nombre}</p>}
              <p className="whitespace-pre-line text-sm text-mute">{emprendimiento.descripcion}</p>
            </div>
            <BotonWhatsApp
              href={linkWhatsapp}
              emprendimientoId={emprendimiento.id}
              className="flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Contactar por WhatsApp
            </BotonWhatsApp>
          </section>

          <section>
            <SeccionTitulo titulo={`Productos y servicios (${productos.length})`} />
            {productos.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                {productos.map((producto) => (
                  <ProductCard key={producto.id} producto={producto} />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-mute">
                Este emprendimiento todavía no tiene publicaciones disponibles.
              </p>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
