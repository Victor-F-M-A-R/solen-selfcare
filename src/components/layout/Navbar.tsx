import Link from 'next/link';
import { Zap, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="glass-panel fixed top-0 z-50 w-full border-b-0 border-white/5 bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-shrink-0 items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0df2f2] to-cyan-700">
              <Zap className="h-5 w-5 text-slate-950" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              SOLEN
            </span>
          </Link>
          {/* Menu Button */}
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-lg text-gray-400 hover:bg-white/5 hover:text-white"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
