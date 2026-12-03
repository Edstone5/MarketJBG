'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIAS, TIPOS_PRODUCTO, ETIQUETAS_TIPO_PRODUCTO } from '@emprende/core';
import type { Database } from '@emprende/db';
import { crearProductoAction, editarProductoAction } from '@/lib/actions/emprendimiento';
import { ImageUploader } from '@/components/ImageUploader';
import type { EstadoFormulario } from '@/lib/actions/auth';
import { useAccion } from '@/lib/useAccion';

const estadoInicial: EstadoFormulario = {};

type ProductoEditable = Pick<
  Database['public']['Tables']['productos']['Row'],
  'id' | 'tipo' | 'nombre' | 'descripcion' | 'precio' | 'categoria_slug' | 'imagenes'
>;

/** Sin `producto` publica uno nuevo; con `producto` edita esa publicación. */
export function ProductoForm({
  emprendimientoId,
  producto,
}: {
  emprendimientoId: string;
  producto?: ProductoEditable;
}) {
  const accion = producto
    ? editarProductoAction.bind(null, producto.id)
    : crearProductoAction.bind(null, emprendimientoId);
  const [estado, propsFormulario, enviando] = useAccion(accion, estadoInicial);
  const [tipo, setTipo] = useState<(typeof TIPOS_PRODUCTO)[number]>(producto?.tipo ?? 'producto');

  return (
    <form {...propsFormulario} className="flex max-w-lg flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-ink">¿Qué vas a publicar?</span>
        <div className="flex gap-2">
          {TIPOS_PRODUCTO.map((valor) => (
            <label
              key={valor}
              className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-center text-sm font-medium ${
                tipo === valor
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : 'border-slate-300 text-mute'
              }`}
            >
              <input
                type="radio"
                name="tipo"
                value={valor}
                checked={tipo === valor}
                onChange={() => setTipo(valor)}
                className="sr-only"
              />
              {ETIQUETAS_TIPO_PRODUCTO[valor]}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="nombre" className="text-sm font-medium text-ink">
          Nombre del {tipo === 'servicio' ? 'servicio' : 'producto'}
        </label>
        <input
          id="nombre"
          name="nombre"
          defaultValue={producto?.nombre}
          required
          minLength={2}
          maxLength={100}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="descripcion" className="text-sm font-medium text-ink">
          Descripción
        </label>
        <textarea
          id="descripcion"
          name="descripcion"
          defaultValue={producto?.descripcion}
          required
          minLength={5}
          maxLength={1000}
          rows={4}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="precio" className="text-sm font-medium text-ink">
            Precio (S/)
          </label>
          <input
            id="precio"
            name="precio"
            defaultValue={producto?.precio}
            type="number"
            step="0.10"
            min="0.10"
            required
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
          />
        </div>

        <div className="flex flex-1 flex-col gap-1">
          <label htmlFor="categoriaSlug" className="text-sm font-medium text-ink">
            Categoría
          </label>
          <select
            id="categoriaSlug"
            name="categoriaSlug"
            defaultValue={producto?.categoria_slug}
            required
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
          >
            {CATEGORIAS.map((categoria) => (
              <option key={categoria.slug} value={categoria.slug}>
                {categoria.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-ink">
          Fotos (opcional, hasta 6){tipo === 'servicio' && ' — por ejemplo, trabajos anteriores'}
        </span>
        <ImageUploader
          bucket="productos"
          name="imagenes"
          multiple
          maxFiles={6}
          initialUrls={producto?.imagenes ?? []}
          borrarAlQuitar={!producto}
        />
      </div>

      {estado.error && (
        <p role="alert" className="text-sm text-red-600">
          {estado.error}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy disabled:opacity-60"
      >
        {producto
          ? enviando
            ? 'Guardando…'
            : 'Guardar cambios'
          : enviando
            ? 'Publicando…'
            : `Publicar ${tipo === 'servicio' ? 'servicio' : 'producto'}`}
      </button>
      {producto && (
        <Link
          href="/mi-emprendimiento"
          className="text-center text-sm font-medium text-mute underline hover:text-primary-700"
        >
          Cancelar
        </Link>
      )}
    </form>
  );
}
