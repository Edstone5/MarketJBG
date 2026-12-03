import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BadgeCheck, ChevronRight, ShieldCheck } from 'lucide-react';
import { BotonWhatsApp } from '@/components/BotonWhatsApp';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { RegistrarVisita } from '@/components/RegistrarVisita';
import { createClient } from '@/lib/supabase/server';
import { obtenerProductoPorId } from '@emprende/db';

const formatoPEN = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
});

export default async function ProductoPage({ params }: PageProps<'/catalogo/[productoId]'>) {
  const { productoId } = await params;
  const supabase = await createClient();

  let producto: Awaited<ReturnType<typeof obtenerProductoPorId>> | null = null;
  try {
    producto = await obtenerProductoPorId(supabase, productoId);
  } catch {
    notFound();
  }
  if (!producto) notFound();

  const emprendimiento = producto.emprendimiento as unknown as {
    id: string;
    nombre: string;
    logo_url: string | null;
    whatsapp: string;
    estado: string;
  } | null;

  const mensajeWhatsapp = encodeURIComponent(
    `Hola, vi "${producto.nombre}" en MarketJBG y me interesa 🙂`,
  );
  const linkWhatsapp = emprendimiento
    ? `https://wa.me/${emprendimiento.whatsapp.replace(/\D/g, '')}?text=${mensajeWhatsapp}`
    : undefined;

  return (
    <>
      <Navbar />
      {emprendimiento && (
        <RegistrarVisita tipo="producto" emprendimientoId={emprendimiento.id} productoId={producto.id} />
      )}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        <nav aria-label="Ruta de navegación" className="flex items-center gap-2 text-sm text-mute">
          <Link href="/catalogo" className="hover:text-brand">
            Catálogo
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <span className="line-clamp-1 font-semibold text-ink">{producto.nombre}</span>
        </nav>

        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-sm">
            {producto.imagenes[0] ? (
              <Image
                src={producto.imagenes[0]}
                alt={producto.nombre}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-tint text-mute">Sin foto</div>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-tint px-3 py-1 text-brand">
                {producto.tipo === 'servicio' ? 'Servicio' : 'Producto'}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy">{producto.nombre}</h1>
            <p className="mt-4 text-5xl font-extrabold text-brand">{formatoPEN.format(producto.precio)}</p>
            <p className="mt-5 whitespace-pre-line leading-relaxed text-ink/80">{producto.descripcion}</p>

            {emprendimiento && (
              <Link
                href={`/emprendimientos/${emprendimiento.id}`}
                className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm hover:border-brand"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-tint">
                  {emprendimiento.logo_url && (
                    <Image src={emprendimiento.logo_url} alt="" fill sizes="3.5rem" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-x-2 font-bold text-ink">
                    <span className="min-w-0 wrap-break-word">{emprendimiento.nombre}</span>
                    <span className="inline-flex items-center gap-1">
                      <BadgeCheck className="h-4 w-4 shrink-0 text-brand2" aria-hidden />
                      <span className="text-xs font-semibold text-brand">Verificado</span>
                    </span>
                  </p>
                  <p className="text-sm text-mute">Emprendimiento estudiantil UNJBG</p>
                </div>
                <span className="text-sm font-semibold text-brand">Ver perfil</span>
              </Link>
            )}

            {linkWhatsapp && emprendimiento && (
              <BotonWhatsApp
                href={linkWhatsapp}
                emprendimientoId={emprendimiento.id}
                productoId={producto.id}
                className="mt-5 flex w-full items-center justify-center gap-3 rounded-2xl bg-whatsapp py-4 text-lg font-bold text-white shadow-lg transition hover:bg-green-800"
              >
                Contactar por WhatsApp
              </BotonWhatsApp>
            )}
            <p className="mt-2 flex items-start gap-1.5 text-xs text-mute">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              MarketJBG no procesa pagos. Coordina la entrega y el pago directamente con el vendedor.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
