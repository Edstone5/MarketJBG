'use client';

import { Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

/** Buscador de la cabecera: lleva a `/catalogo?q=…` conservando el resto de filtros de la URL. */
export function SearchBar({ initialQuery }: { initialQuery?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(initialQuery ?? searchParams.get('q') ?? '');

  function buscar(event: React.FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set('q', query);
    } else {
      params.delete('q');
    }
    router.push(`/catalogo?${params.toString()}`);
  }

  return (
    <form
      onSubmit={buscar}
      role="search"
      className="flex items-center rounded-2xl border-2 border-slate-200 bg-page px-4 focus-within:border-brand focus-within:bg-white"
    >
      <Search className="h-5 w-5 shrink-0 text-mute" aria-hidden />
      <input
        type="search"
        aria-label="Buscar productos y servicios"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="¿Qué estás buscando hoy?"
        className="w-full min-w-0 bg-transparent px-3 py-3 text-sm text-ink outline-none placeholder:text-mute"
      />
      <button
        type="submit"
        className="hidden shrink-0 rounded-xl bg-brand px-4 py-1.5 text-sm font-semibold text-white hover:bg-navy sm:block"
      >
        Buscar
      </button>
    </form>
  );
}
