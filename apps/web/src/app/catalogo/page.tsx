import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CategoryChips } from '@/components/CategoryChips';
import { ProductCard, type ProductoCatalogo } from '@/components/ProductCard';
import { createClient } from '@/lib/supabase/server';
import { CATEGORIAS, CATEGORIA_SLUGS } from '@emprende/core';
import { listarProductosCatalogo, type FiltroCatalogo } from '@emprende/db';

export const metadata: Metadata = {
  title: 'Catálogo',
};

export default async function CatalogoPage({
  searchParams,
}: PageProps<'/catalogo'>) {
  const params = await searchParams;
  const categoriaSlug =
    typeof params.categoria === 'string' && (CATEGORIA_SLUGS as readonly string[]).includes(params.categoria)
      ? (params.categoria as FiltroCatalogo['categoriaSlug'])
      : undefined;
  const query = typeof params.q === 'string' ? params.q.slice(0, 120) : undefined;

  const supabase = await createClient();
  let productos: ProductoCatalogo[] = [];
  let errorConexion = false;

  try {
    const filtro: Partial<FiltroCatalogo> = {
      categoriaSlug,
      query,
      ordenarPor: 'recientes',
    };
    const data = await listarProductosCatalogo(supabase, filtro);
    productos = (data ?? []) as unknown as ProductoCatalogo[];
  } catch (error) {
    console.error('No se pudo cargar el catálogo', error);
    errorConexion = true;
  }

  const categoria = CATEGORIAS.find((c) => c.slug === categoriaSlug);
  const titulo = categoria ? categoria.nombre : 'Catálogo de emprendimientos';

  return (
    <>
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">{titulo}</h1>
          {!errorConexion && (
            <p className="text-sm text-mute">
              {productos.length} {productos.length === 1 ? 'resultado' : 'resultados'}
              {query ? ` para «${query}»` : ''}
            </p>
          )}
        </div>
        <CategoryChips activa={categoriaSlug} />

        <h2 className="sr-only">Resultados</h2>
        {errorConexion ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-mute">
            No pudimos cargar el catálogo en este momento. Inténtalo de nuevo en unos minutos.
          </p>
        ) : productos.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {productos.map((producto) => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-mute">
            No encontramos productos con esos filtros.
          </p>
        )}
      </main>
      <Footer />
    </>
  );
}
