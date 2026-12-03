import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Package, ShieldCheck, Smartphone, Sparkles, Store, Zap } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CategoryChips } from '@/components/CategoryChips';
import { ProductCard, type ProductoCatalogo } from '@/components/ProductCard';
import { SeccionTitulo } from '@/components/SeccionTitulo';
import { createClient } from '@/lib/supabase/server';
import { listarProductosCatalogo } from '@emprende/db';

/** Posición y giro de cada foto del collage del héroe (hasta 3, con las fotos reales más recientes). */
const POSICIONES_COLLAGE = [
  'left-2 top-0 h-48 w-40 -rotate-6',
  'right-0 top-8 h-56 w-44 rotate-3',
  'bottom-0 left-16 h-44 w-48 -rotate-2',
];

export default async function HomePage() {
  const supabase = await createClient();
  let productos: ProductoCatalogo[] = [];

  try {
    const data = await listarProductosCatalogo(supabase, { ordenarPor: 'recientes' });
    productos = (data ?? []).slice(0, 8) as unknown as ProductoCatalogo[];
  } catch (error) {
    // Si falla la consulta, la página igual debe mostrarse (sin productos) en vez de romperse.
    console.error('No se pudo cargar el catálogo en el inicio', error);
    productos = [];
  }

  // El collage usa las fotos reales de los productos más recientes; sin fotos, muestra mosaicos con iconos.
  const fotos = productos.filter((producto) => producto.imagenes[0]).slice(0, POSICIONES_COLLAGE.length);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto w-full max-w-7xl px-4 pt-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-brand to-brand2 text-white shadow-xl">
            <div className="grid items-center gap-6 p-8 md:grid-cols-2 md:p-14">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                  <Zap className="h-3.5 w-3.5" aria-hidden />
                  Hecho por estudiantes de la UNJBG
                </span>
                <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
                  Descubre todo lo que emprenden nuestros estudiantes
                </h1>
                <p className="mt-4 max-w-md text-lg text-white">
                  Compra, descubre y apoya el talento de la comunidad basadrina.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/catalogo"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-warn px-6 py-3.5 text-base font-semibold text-ink transition hover:bg-accent-400"
                  >
                    Explorar catálogo
                    <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
                  </Link>
                  <Link
                    href="/mi-emprendimiento"
                    className="rounded-xl border-2 border-white/60 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white hover:text-brand"
                  >
                    Publicar mi emprendimiento
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap gap-5 text-sm text-white">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" aria-hidden />
                    Vendedores verificados
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Compra por WhatsApp
                  </span>
                </div>
              </div>

              <div className="relative hidden h-80 md:block" aria-hidden>
                {POSICIONES_COLLAGE.map((posicion, indice) => {
                  const producto = fotos[indice];
                  return (
                    <div
                      key={posicion}
                      className={`absolute overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br from-sky to-brand shadow-2xl ${posicion}`}
                    >
                      {producto ? (
                        <Image
                          src={producto.imagenes[0]}
                          alt=""
                          fill
                          sizes="12rem"
                          className="object-cover"
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center text-white/90">
                          {indice === 1 ? (
                            <Store className="h-10 w-10" />
                          ) : (
                            <Package className="h-10 w-10" />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky/30 blur-3xl" />
          </div>
        </section>

        <section className="mx-auto mt-10 grid w-full max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              titulo: 'Estudiantes verificados',
              texto: 'Solo se registran personas con correo institucional @unjbg.edu.pe confirmado.',
            },
            {
              icon: Smartphone,
              titulo: 'Contacto directo',
              texto: 'Coordina la compra por WhatsApp directamente con el vendedor.',
            },
            {
              icon: Sparkles,
              titulo: 'Sin comisiones por venta',
              texto: 'Solo una micro-suscripción mensual validada por Yape.',
            },
          ].map(({ icon: Icon, titulo, texto }) => (
            <div key={titulo} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <span className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-tint text-brand">
                <Icon className="h-[22px] w-[22px]" aria-hidden />
              </span>
              <p className="font-bold text-ink">{titulo}</p>
              <p className="text-sm text-mute">{texto}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto mt-12 w-full max-w-7xl px-4">
          <SeccionTitulo
            titulo="Categorías"
            subtitulo="Encuentra lo que necesitas en segundos"
            href="/catalogo"
          />
          <CategoryChips marcarActiva={false} />
        </section>

        <section className="mx-auto mt-12 w-full max-w-7xl px-4">
          <SeccionTitulo
            titulo="Recién publicado"
            subtitulo="Lo último que emprenden los basadrinos"
            href="/catalogo"
            enlace="Ver todo el catálogo"
          />
          {productos.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
              {productos.map((producto) => (
                <ProductCard key={producto.id} producto={producto} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-mute">
              Todavía no hay productos publicados. ¡Sé el primer emprendimiento del catálogo!
            </p>
          )}
        </section>

        <section className="mx-auto mt-14 w-full max-w-7xl px-4">
          <div className="grid items-center overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-extrabold text-navy">¿Tienes un emprendimiento?</h2>
              <p className="mt-3 text-mute">
                Publica tus productos, recibe consultas directas por WhatsApp y mide tus visitas con
                estadísticas. Exclusivo para estudiantes con correo @unjbg.edu.pe.
              </p>
              <Link
                href="/mi-emprendimiento"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy"
              >
                Quiero vender en MarketJBG
              </Link>
            </div>
            <div
              className="grid h-48 place-items-center bg-gradient-to-br from-navy via-brand to-sky text-white md:h-full md:min-h-64"
              aria-hidden
            >
              <Store className="h-20 w-20 opacity-90" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
