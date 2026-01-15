import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/50 backdrop-blur-md supports-[backdrop-filter]:bg-slate-950/50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          SOLEN
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Funcionalidades
          </Link>
          <Link
            href="#calculator"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Calculadora de Perda
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Sobre
          </Link>
        </div>
        <Button variant="default" className="hidden md:flex">
          Agendar Demo
        </Button>
      </div>
    </nav>
  );
}
