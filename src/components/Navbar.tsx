/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { LanguageSwitcher, useLanguage } from '../i18n';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export default function Navbar({ currentTab, setCurrentTab }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'ticket-booking', label: t.nav['ticket-booking'] },
    { id: 'packages', label: t.nav.packages },
    { id: 'destinations', label: t.nav.destinations },
    { id: 'services', label: t.nav.services },
    { id: 'about', label: t.nav.about },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl =
    'https://wa.me/94774142153?text=' +
    encodeURIComponent('Hello AL Tawi Travels! I would like to inquire about GCC Employment Visas or Flight Ticket Booking.');

  return (
    <>
      {/* Top Utility Strip (Scrolls naturally; clean on phone, tablet, and desktop) */}
      <div className="bg-[#0B1A2B] text-slate-300 border-b border-white/10 text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-[#D6AE62] whitespace-nowrap truncate">Lic. L L NO 2465</span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-500">·</span>
            <span className="hidden sm:inline whitespace-nowrap">Govt. Approved Foreign Employment Agency</span>
            <span aria-hidden="true" className="hidden lg:inline text-slate-500">·</span>
            <span className="hidden lg:inline truncate">48/1/1, First Floor, Dambulla Road, Kurunagala</span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`hidden sm:inline-block text-xs font-medium whitespace-nowrap transition-colors ${
                currentTab === 'admin'
                  ? 'text-[#D6AE62] underline underline-offset-4'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.nav.admin}
            </button>
            <LanguageSwitcher variant="dark" />
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#10243A]/95 backdrop-blur-md text-white border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
          {/* Zone 1: Brand Logo & Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group shrink-0 focus:outline-none whitespace-nowrap min-h-[48px]"
          >
            <div className="w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-xl bg-white shadow-md ring-2 ring-[#D6AE62]/70 flex items-center justify-center shrink-0 overflow-hidden group-hover:scale-105 transition-transform">
              <img
                src="/assets/aistudio/al_tawi_tr_b4e569b0.jpg"
                alt="AL Tawi Travels Logo"
                className="w-full h-full object-contain scale-125"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-tight font-serif text-white whitespace-nowrap">
              AL Tawi <span className="text-[#D6AE62]">Travels</span>
            </span>
          </button>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-200">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  currentTab === item.id
                    ? 'border-[#D6AE62] text-[#D6AE62] font-semibold'
                    : 'border-transparent hover:text-white hover:border-white/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2 rounded-lg text-xs font-semibold tracking-wide shadow-sm transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>+94 77 414 2153</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#10243A] border-b border-white/10 px-4 pt-2 pb-6 space-y-1.5 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] ${
                  currentTab === item.id
                    ? 'bg-[#167D65] text-white font-semibold'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] ${
                currentTab === 'admin'
                  ? 'bg-[#167D65] text-white font-semibold'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {t.nav.admin}
            </button>
            <div className="pt-3 border-t border-white/10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-lg font-medium text-sm shadow-md min-h-[44px]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>WhatsApp: +94 77 414 2153</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
