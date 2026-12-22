/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  Shield,
  Award,
  ArrowRight,
  Star,
  CheckCircle,
  Phone,
  FileText,
  Plane,
  Clock,
  ClipboardCheck,
} from 'lucide-react';
import { DESTINATIONS, TESTIMONIALS, VISA_SUCCESS_HIGHLIGHTS } from '../data';
import { useLanguage } from '../i18n';
import CurrencyConverter from './CurrencyConverter';
import VisaStatusTracker from './VisaStatusTracker';

interface HomeViewProps {
  setCurrentTab: (tab: string) => void;
  onSelectDestination: (id: string) => void;
  onSelectPackage: (id: string) => void;
}

export default function HomeView({ setCurrentTab, onSelectDestination }: HomeViewProps) {
  const { t } = useLanguage();
  const whatsappUrl =
    'https://wa.me/94774142153?text=' +
    encodeURIComponent('Hello AL Tawi Travels! I am interested in GCC Employment Visas and Flight Ticket Booking. Please share details.');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] sm:min-h-[78vh] lg:min-h-[82vh] flex items-center justify-center text-white overflow-hidden">
        {/* Background Image with Scrim */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/modern_airline_hero_1797338993211.jpg"
            alt="AL Tawi Travels Modern Airline & Flight Booking"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/95 via-[#10243A]/60 to-black/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 sm:py-16 lg:py-20">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#D6AE62] mb-4 sm:mb-5">
            <span>{t.hero.badge}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>SLBFE Lic. L L NO 2465</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5 sm:mb-6 font-serif leading-[1.14] text-balance max-w-4xl mx-auto"
          >
            {t.hero.title.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block mr-[0.25em]"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 sm:mb-10 font-sans font-normal leading-relaxed"
          >
            {t.hero.subtitle}
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setCurrentTab('ticket-booking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-[#167D65] hover:bg-[#136652] text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-lg transition-all flex items-center justify-center gap-2 group whitespace-nowrap min-h-[48px]"
            >
              <FileText className="w-4 h-4" />
              <span>{t.hero.applyCta}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base shadow-lg transition-all flex items-center justify-center gap-2.5 whitespace-nowrap min-h-[48px]"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>{t.hero.whatsappCta}</span>
            </a>
          </div>

          {/* Trust Metrics Bar */}
          <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            {t.hero.trust.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <span className="text-xl sm:text-3xl font-bold font-serif text-[#D6AE62] tabular-nums">{item.label}</span>
                <span className="text-[11px] sm:text-xs text-slate-300 mt-1 uppercase tracking-wider font-medium">
                  {item.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Focus: GCC Work Visas & Flight Ticket Bookings */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
              {t.flagship.eyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#10243A] font-serif mb-4">
              {t.flagship.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">{t.flagship.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 mb-12 sm:mb-16">
            {/* GCC Work Visa Feature Card */}
            <div className="bg-[#F7F8FA] rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="relative h-56 sm:h-72 overflow-hidden">
                <img
                  src="/src/assets/images/gcc_work_visa_1797251433678.jpg"
                  alt="GCC Work Visa Services"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6AE62] block mb-1">
                    Employment Visas
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif">{t.flagship.visaTitle}</h3>
                </div>
              </div>

              <div className="p-5 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <p className="text-slate-700 text-sm leading-relaxed">{t.flagship.visaDesc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'UAE MOHRE & Residence Visas',
                    'Saudi Muqeem & Qiwa Visas',
                    'Qatar HAYA A1, A2 & Work Visas',
                    'Oman & Bahrain Work Visas',
                    'Medical & ID Assistance',
                    'Fast-Track Attestation',
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-[#167D65] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTab('ticket-booking');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#167D65] hover:text-[#10243A] flex items-center justify-center sm:justify-start gap-1 py-2"
                  >
                    <span>{t.flagship.visaLink}</span> <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="https://wa.me/94774142153?text=Hello%20AL%20Tawi%20Travels!%20I%20would%20like%20to%20apply%20for%20a%20GCC%20Work%20Visa."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all whitespace-nowrap min-h-[44px]"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>{t.flagship.visaBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Flight Ticket Booking Feature Card */}
            <div className="bg-[#F7F8FA] rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
              <div className="relative h-56 sm:h-72 overflow-hidden">
                <img
                  src="/src/assets/images/flight_ticket_booking_1797251432251.jpg"
                  alt="Flight Ticket Booking"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6AE62] block mb-1">
                    Air Travel
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif">{t.flagship.flightTitle}</h3>
                </div>
              </div>

              <div className="p-5 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <p className="text-slate-700 text-sm leading-relaxed">{t.flagship.flightDesc}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    'Emirates, Qatar, Saudia & Etihad',
                    'Special Worker & Expat Fares',
                    'Extra Baggage Allowance Included',
                    'Instant E-Ticket Issuance',
                    'Flexible Date Changes',
                    '24/7 Flight Support',
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <CheckCircle className="w-4 h-4 text-[#167D65] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentTab('ticket-booking');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-[#167D65] hover:text-[#10243A] flex items-center justify-center sm:justify-start gap-1 py-2"
                  >
                    <span>{t.flagship.flightLink}</span> <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="https://wa.me/94774142153?text=Hello%20AL%20Tawi%20Travels!%20I%20would%20like%20to%20book%20a%20flight%20ticket."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all whitespace-nowrap min-h-[44px]"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>{t.flagship.flightBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setCurrentTab('ticket-booking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#10243A] hover:bg-[#167D65] text-white px-6 sm:px-8 py-4 rounded-xl font-semibold text-sm shadow-md transition-all inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <span>{t.flagship.exploreAll}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setCurrentTab('ticket-booking');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F7F8FA] hover:bg-slate-100 text-[#10243A] border border-slate-300 px-6 py-4 rounded-xl font-semibold text-sm transition-all inline-flex items-center justify-center gap-2 min-h-[48px]"
            >
              <ClipboardCheck className="w-4 h-4 text-[#167D65]" />
              <span>{t.showcase.checklistCta}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Visa & Departure Success Showcase */}
      <section className="py-20 bg-[#F7F8FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
              {t.showcase.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10243A] font-serif mb-4">
              {t.showcase.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">{t.showcase.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VISA_SUCCESS_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.country} - ${item.role}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/90 via-[#10243A]/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="text-[11px] uppercase tracking-wider text-[#D6AE62] font-semibold block">
                      {item.country} · {t.showcase.verifiedTag}
                    </span>
                    <h3 className="text-lg font-bold font-serif">{item.role}</h3>
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
                  <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">{t.showcase.routeLabel}</span>
                      <span className="font-semibold text-[#10243A]">{item.departureRoute}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#167D65]" />
                        {t.showcase.processingLabel}
                      </span>
                      <span className="font-semibold text-[#167D65]">{item.processingTime}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1">Applicant: {item.clientInitials}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations Preview */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
                Island Wonders
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#10243A] font-serif">
                Sri Lanka Tour Packages & Destinations
              </h2>
            </div>
            <button
              onClick={() => {
                setCurrentTab('destinations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold text-[#167D65] hover:text-[#10243A] transition-colors group"
            >
              <span>View All Destinations</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTINATIONS.slice(0, 4).map((dest) => (
              <div
                key={dest.id}
                onClick={() => {
                  onSelectDestination(dest.id);
                  setCurrentTab('destinations');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group cursor-pointer bg-[#F7F8FA] rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <span className="text-[10px] uppercase tracking-widest text-[#D6AE62] font-semibold block">
                      {dest.region}
                    </span>
                    <h3 className="text-xl font-bold font-serif">{dest.name}</h3>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">{dest.tagline}</p>
                  <div className="flex items-center text-xs font-semibold text-[#167D65] group-hover:text-[#10243A]">
                    <span>Explore Destination</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose AL Tawi Travels */}
      <section className="py-20 bg-[#F7F8FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
              The AL Tawi Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10243A] font-serif mb-4">
              Why Choose AL Tawi Travels?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From GCC work visa processing and instant flight tickets to luxury Sri Lankan tours, we provide trusted end-to-end service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#D6AE62] transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">Govt. Approved (L L 2465)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Licensed Sri Lankan foreign employment agency ensuring transparent, compliant visa and ticketing service.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#D6AE62] transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">GCC Visa Experts</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Specialized documentation support for employment in UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#D6AE62] transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] mb-6">
                <Plane className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">Best Flight Fares</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Competitive airline ticketing with special worker discounts and flexible baggage allowances for international travel.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-[#D6AE62] transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">24/7 WhatsApp Support</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Available around the clock to answer your queries and assist with urgent travel and visa needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Visa Status Tracker & Live Currency Converter Section */}
      <section className="py-14 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
          <VisaStatusTracker />
          <div className="max-w-3xl mx-auto">
            <CurrencyConverter />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
              Client Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#10243A] font-serif mb-4">
              What Our Clients Say
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Read reviews from travelers and GCC work visa clients who trusted AL Tawi Travels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item, i) => (
              <div
                key={i}
                className="bg-[#F7F8FA] p-8 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-4">
                    {[...Array(item.rating)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed italic mb-6">&quot;{item.text}&quot;</p>
                </div>
                <div>
                  <h4 className="font-bold text-[#10243A] font-serif">{item.name}</h4>
                  <p className="text-xs text-slate-500">
                    {item.location} · <span className="text-[#167D65] font-medium">{item.tour}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
