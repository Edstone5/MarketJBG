import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

/** Logotipo de MarketJBG: icono de bolsa sobre degradado azul + nombre en dos tonos (diseño de Figma Make). */
export function Logo({
  tono = 'claro',
  className = '',
}: {
  /** `claro` para fondos blancos; `oscuro` para el pie y el panel (fondo navy). */
  tono?: 'claro' | 'oscuro';
  className?: string;
}) {
  return (
    <Link href="/" aria-label="MarketJBG, ir al inicio" className={`flex shrink-0 items-center gap-2 ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky to-brand text-white shadow-md">
        <ShoppingBag className="h-5 w-5" aria-hidden />
      </span>
      <span
        className={`text-xl font-extrabold tracking-tight ${tono === 'oscuro' ? 'text-white' : 'text-navy'}`}
      >
        Market<span className={tono === 'oscuro' ? 'text-sky' : 'text-brand2'}>JBG</span>
      </span>
    </Link>
  );
}
