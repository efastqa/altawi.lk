/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { LanguageSwitcher, useLanguage } from '../i18n';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const whatsappUrl =
    'https://wa.me/94774142153?text=' +
    encodeURIComponent('Hello AL Tawi Travels! I would like to inquire about GCC Employment Visas or travel packages.');

  return (
    <footer className="bg-[#10243A] text-white pt-14 sm:pt-16 pb-24 sm:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white shadow-md ring-2 ring-[#D6AE62]/70 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/assets/aistudio/al_tawi_tr_b4e569b0.jpg"
                  alt="AL Tawi Travels Logo"
                  className="w-full h-full object-contain scale-125"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl font-bold font-serif">AL Tawi Travels</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{t.footer.tagline}</p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>
                <span className="text-[#D6AE62] font-semibold">Govt. Approved Foreign Employment Agency</span>
              </p>
              <p>
                <span className="text-[#D6AE62] font-semibold">License No:</span> L L NO 2465
              </p>
              <p>
                <span className="text-[#D6AE62] font-semibold">Address:</span> 48/1/1, First Floor, Dambulla Road, Kurunagala
              </p>
            </div>
            <div className="pt-2">
              <LanguageSwitcher variant="dark" />
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-4 font-serif text-[#D6AE62]">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('ticket-booking');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav['ticket-booking']}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('destinations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav.destinations}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('packages');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav.packages}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors"
                >
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setCurrentTab('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D6AE62] transition-colors text-slate-400"
                >
                  {t.nav.admin}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div>
            <h4 className="text-base font-semibold mb-4 font-serif text-[#D6AE62]">{t.footer.directContact}</h4>
            <div className="space-y-3 text-sm text-slate-300">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#167D65]/30 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#D6AE62]" />
                </div>
                <span>+94 77 414 2153 (WhatsApp)</span>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#167D65]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#D6AE62]" />
                </div>
                <span>altawimsm@yahoo.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#167D65]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#D6AE62]" />
                </div>
                <span>48/1/1, First Floor, Dambulla Road, Kurunagala</span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-base font-semibold mb-4 font-serif text-[#D6AE62]">{t.footer.newsletter}</h4>
            <p className="text-xs text-slate-300 mb-4">{t.footer.newsletterDesc}</p>
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#167D65]/20 text-[#167D65] p-3 rounded-xl text-xs font-medium border border-[#167D65]/30">
                <CheckCircle2 className="w-4 h-4 text-[#167D65] shrink-0" />
                <span>{t.footer.subscribedMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#D6AE62]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#167D65] hover:bg-[#136652] text-white font-medium py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.footer.subscribeBtn}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} AL Tawi Travels. All rights reserved. Managing Director: Hasri.</p>
          <div className="flex items-center gap-6">
            <span>Lic. No: L L NO 2465</span>
            <span>Kurunagala, Sri Lanka</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
