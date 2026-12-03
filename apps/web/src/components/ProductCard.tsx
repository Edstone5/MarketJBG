import Image from 'next/image';
import Link from 'next/link';
import { BadgeCheck, Package, Wrench } from 'lucide-react';
import type { TipoProducto } from '@emprende/db';

export interface ProductoCatalogo {
  id: string;
  tipo: TipoProducto;
  nombre: string;
  precio: number;
  imagenes: string[];
  emprendimiento: {
    id: string;
    nombre: string;
    logo_url: string | null;
  } | null;
}

const formatoPEN = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
});

export function ProductCard({ producto }: { producto: ProductoCatalogo }) {
  const imagen = producto.imagenes[0];
  const esServicio = producto.tipo === 'servicio';

  return (
    <Link
      href={`/catalogo/${producto.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-tint">
        {imagen ? (
          <Image
            src={imagen}
            alt={producto.nombre}
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-1 text-mute">
            {esServicio ? (
              <Wrench className="h-6 w-6" aria-hidden />
            ) : (
              <Package className="h-6 w-6" aria-hidden />
            )}
            <span className="text-sm">{esServicio ? 'Servicio' : 'Sin foto'}</span>
          </div>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand backdrop-blur">
          {esServicio ? 'Servicio' : 'Producto'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug text-ink">
          {producto.nombre}
        </h3>
        {producto.emprendimiento && (
          <div className="mt-1 flex items-center gap-1 text-xs text-mute">
            <span className="truncate">{producto.emprendimiento.nombre}</span>
            <BadgeCheck className="h-4 w-4 shrink-0 text-brand2" aria-label="Emprendimiento verificado" />
          </div>
        )}
        <p className="mt-2 text-xl font-extrabold text-navy">{formatoPEN.format(producto.precio)}</p>
        <span className="mt-3 w-full rounded-xl bg-tint px-4 py-2.5 text-center text-sm font-semibold text-brand transition group-hover:bg-brand group-hover:text-white">
          {esServicio ? 'Ver servicio' : 'Ver producto'}
        </span>
      </div>
    </Link>
  );
}
