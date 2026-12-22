/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Car, ShieldCheck, Compass, Users, Heart, Mountain, Binoculars, Landmark, Hotel, MapPin, CheckCircle, Phone, ArrowRight } from 'lucide-react';
import { SERVICES, TravelService } from '../data';

interface ServicesViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function ServicesView({ setCurrentTab }: ServicesViewProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Car': return <Car className="w-6 h-6 text-[#167D65]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#167D65]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#167D65]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#167D65]" />;
      case 'Heart': return <Heart className="w-6 h-6 text-[#167D65]" />;
      case 'Mountain': return <Mountain className="w-6 h-6 text-[#167D65]" />;
      case 'Binoculars': return <Binoculars className="w-6 h-6 text-[#167D65]" />;
      case 'Landmark': return <Landmark className="w-6 h-6 text-[#167D65]" />;
      case 'Hotel': return <Hotel className="w-6 h-6 text-[#167D65]" />;
      case 'MapPin': return <MapPin className="w-6 h-6 text-[#167D65]" />;
      default: return <Compass className="w-6 h-6 text-[#167D65]" />;
    }
  };

  const getWhatsAppUrl = (serviceTitle: string) => {
    const msg = encodeURIComponent(`Hello AL Tawi Travels! I would like to inquire about your "${serviceTitle}" service.`);
    return `https://wa.me/94774142153?text=${msg}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-12 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/src/assets/images/hero_sri_lanka_1797251058925.jpg"
            alt="Sri Lanka travel services"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">Professional Hospitality</span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif mb-4">Our Travel Services</h1>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-light">
            From airport pickups and private chauffeured transport to wildlife safaris and honeymoon planning, we handle every detail.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service: TravelService) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#167D65]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-2xl font-bold font-serif text-[#10243A] mb-3">
                  {service.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.fullDesc}
                </p>

                <div className="space-y-2 mb-8 pt-4 border-t border-slate-100">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                      <CheckCircle className="w-3.5 h-3.5 text-[#167D65] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#10243A]">Available 24/7</span>
                <a
                  href={getWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all min-h-[44px] sm:min-h-0"
                >
                  <Phone className="w-3.5 h-3.5 fill-current" />
                  <span>Inquire via WhatsApp</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-12 sm:mt-16 bg-[#10243A] text-white rounded-3xl p-6 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <img
              src="/src/assets/images/destinations_sri_lanka_1797251059079.jpg"
              alt="Sri Lanka scenery"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold font-serif">Need a Custom Combination of Services?</h3>
            <p className="text-slate-300 text-sm sm:text-base">
              Whether you need airport transfer combined with hotel bookings and private transport, Hasri is ready to arrange it all for you.
            </p>
            <div className="pt-4">
              <button
                onClick={() => { setCurrentTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full sm:w-auto justify-center bg-[#D6AE62] hover:bg-[#c29b52] text-[#10243A] px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg transition-all inline-flex items-center gap-2 min-h-[44px]"
              >
                <span>Contact AL Tawi Travels</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
