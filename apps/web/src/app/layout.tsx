import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'MarketJBG · Catálogo de Emprendimientos Universitarios',
    template: '%s · MarketJBG',
  },
  description:
    'Catálogo de emprendimientos de estudiantes de la Universidad Nacional Jorge Basadre Grohmann. Descubre y apoya negocios verificados de tu propia comunidad universitaria.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${inter.variable} h-full antialiased`}>
      {/* pb-16 en móvil deja sitio a la barra inferior fija (BarraInferior); en escritorio no hay barra. */}
      <body className="flex min-h-full flex-col bg-page pb-16 text-ink md:pb-0">{children}</body>
    </html>
  );
}
