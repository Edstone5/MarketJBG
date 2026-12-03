import { Suspense } from 'react';
import Link from 'next/link';
import { MapPin, Store, User } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Logo } from './Logo';
import { BarraInferior, NavegacionEscritorio } from './NavLinks';
import { SearchBar } from './SearchBar';

interface Sesion {
  conSesion: boolean;
  esAdmin: boolean;
}

/** Lee la sesión; si Supabase no responde, la barra se muestra como visitante en vez de romper la página. */
async function leerSesion(): Promise<Sesion> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { conSesion: false, esAdmin: false };

    const { data: perfil } = await supabase
      .from('perfiles')
      .select('rol')
      .eq('id', user.id)
      .maybeSingle();
    return { conSesion: true, esAdmin: perfil?.rol === 'admin' };
  } catch {
    return { conSesion: false, esAdmin: false };
  }
}

export async function Navbar() {
  const sesion = await leerSesion();
  const { conSesion } = sesion;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="bg-navy text-xs text-white/90">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Hecho por estudiantes de la <b>UNJBG · Tacna</b>
            </span>
            <span className="hidden sm:block">
              Exclusivo para la comunidad basadrina · Ventas coordinadas por WhatsApp
            </span>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-4">
          <Logo />
          <div className="min-w-0 flex-1">
            <Suspense fallback={<div className="h-[50px] rounded-2xl border-2 border-slate-200 bg-page" />}>
              <SearchBar />
            </Suspense>
          </div>
          <Link
            href="/mi-emprendimiento"
            className="hidden shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-warn to-orange-500 px-4 py-2.5 text-sm font-bold text-ink shadow-md hover:opacity-90 lg:flex"
          >
            <Store className="h-[18px] w-[18px]" aria-hidden />
            Vender en MarketJBG
          </Link>
          <Link
            href={conSesion ? '/mi-cuenta' : '/login'}
            className="hidden shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand md:inline-flex"
          >
            <User className="h-[18px] w-[18px]" aria-hidden />
            {conSesion ? 'Mi cuenta' : 'Iniciar sesión'}
          </Link>
        </div>

        <NavegacionEscritorio {...sesion} />
      </header>
      <BarraInferior {...sesion} />
    </>
  );
}
