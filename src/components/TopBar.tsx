import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopBarProps {
  onNavigate: (sectionId: string) => void;
}

export function TopBar({ onNavigate }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('beranda');
          }}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          Mandarin Kita
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Navigasi Utama">
          <a
            href="#bab-1"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('bab-1');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Bab 1: Sapaan
          </a>
          <a
            href="#bab-2"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('bab-2');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Bab 2: Hobi
          </a>
          <a
            href="#bab-3"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('bab-3');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Bab 3: Perkenalan
          </a>
          <a
            href="#kuis"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('kuis');
            }}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Kuis Latihan
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('kuis')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#C83228] rounded-lg hover:bg-[#A8261E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mulai Kuis
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <a
            href="#bab-1"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('bab-1');
            }}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            Bab 1: Sapaan & Angka
          </a>
          <a
            href="#bab-2"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('bab-2');
            }}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            Bab 2: Hobi
          </a>
          <a
            href="#bab-3"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('bab-3');
            }}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
          >
            Bab 3: Perkenalan Diri
          </a>
          <a
            href="#kuis"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('kuis');
            }}
            className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-[#C83228] hover:bg-red-50"
          >
            Kuis Latihan Bab 1–3
          </a>
        </div>
      )}
    </header>
  );
}
