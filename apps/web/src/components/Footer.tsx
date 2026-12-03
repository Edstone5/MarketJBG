import Link from 'next/link';
import { Logo } from './Logo';

const columnas = [
  {
    titulo: 'Navegación',
    enlaces: [
      { href: '/', texto: 'Inicio' },
      { href: '/catalogo', texto: 'Catálogo' },
      { href: '/mi-emprendimiento', texto: 'Vender en MarketJBG' },
    ],
  },
  {
    titulo: 'Legal y cuenta',
    enlaces: [
      { href: '/privacidad', texto: 'Política de Privacidad' },
      { href: '/terminos', texto: 'Términos y Condiciones' },
      { href: '/eliminar-cuenta', texto: 'Eliminar mi cuenta' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-navy pb-10 pt-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo tono="oscuro" />
          <p className="mt-3 max-w-sm text-sm text-white/80">
            El catálogo de emprendimientos de la comunidad basadrina. Descubre y apoya los negocios de
            estudiantes de la Universidad Nacional Jorge Basadre Grohmann, Tacna – Perú.
          </p>
        </div>
        {columnas.map(({ titulo, enlaces }) => (
          <nav key={titulo} aria-label={titulo}>
            <h2 className="mb-3 text-sm font-bold text-white">{titulo}</h2>
            <ul>
              {enlaces.map(({ href, texto }) => (
                <li key={href}>
                  <Link href={href} className="block py-1 text-sm text-white/80 hover:text-white">
                    {texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/70">
        © {new Date().getFullYear()} MarketJBG. Proyecto estudiantil de la UNJBG, independiente de la universidad.
        Las compras se coordinan directamente con el vendedor por WhatsApp.
      </p>
    </footer>
  );
}
