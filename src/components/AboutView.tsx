/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Compass, ShieldCheck, Heart, Award, CheckCircle, Phone } from 'lucide-react';

interface AboutViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function AboutView({ setCurrentTab }: AboutViewProps) {
  const whatsappUrl = 'https://wa.me/94774142153?text=' + encodeURIComponent('Hello Hasri! I would like to chat about planning a tour with AL Tawi Travels.');

  return (
    <div className="min-h-screen bg-white">
      
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-12 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/src/assets/images/destinations_sri_lanka_1797251059079.jpg"
            alt="Sigiriya Sri Lanka"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">About Our Company</span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif mb-4">Welcome to AL Tawi Travels</h1>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-light">
            Crafting unforgettable Sri Lankan journeys with personalized care, luxury transport, and authentic local expertise.
          </p>
        </div>
      </section>

      {/* Owner & Company Story */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block">Founder & Director</span>
              <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#10243A] leading-tight">
                Meet Hasri — Your Dedicated Sri Lanka Travel Expert
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                AL Tawi Travels was founded by Hasri with a singular vision: to share the breathtaking beauty, rich 2,500-year heritage, and warm hospitality of Sri Lanka with travelers from across the globe.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                With years of hands-on experience in luxury tourism, transportation, and custom itinerary planning, Hasri and his professional team ensure every guest experiences a seamless, safe, and truly magical holiday.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-[#F7F8FA] p-4 rounded-xl border border-slate-200">
                  <span className="text-2xl font-bold font-serif text-[#167D65] block mb-1">100%</span>
                  <span className="text-xs text-slate-600 font-medium">Personalized Itineraries</span>
                </div>
                <div className="bg-[#F7F8FA] p-4 rounded-xl border border-slate-200">
                  <span className="text-2xl font-bold font-serif text-[#167D65] block mb-1">24/7</span>
                  <span className="text-xs text-slate-600 font-medium">WhatsApp Support by Hasri</span>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3.5 rounded-xl font-medium text-sm shadow-md transition-all flex items-center gap-2 min-h-[44px]"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Chat Directly with Hasri</span>
                </a>
              </div>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#10243A] aspect-[4/5]">
                <img
                  src="/assets/aistudio/PHOTO-2026-12-14-16-03-37_836dc7cf.jpg"
                  alt="Hasri - Managing Director, AL Tawi Travels"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src="/src/assets/images/tours_sri_lanka_1797251060480.jpg"
                  alt="Sri Lanka scenic train journey"
                  className="w-full h-60 sm:h-[320px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="sm:col-span-2 bg-[#10243A] text-white p-6 rounded-2xl shadow-xl border border-white/10">
                <p className="text-sm italic font-serif text-[#D6AE62] mb-2">&quot;Your Journey, Our Passion. We treat every traveler and worker like family.&quot;</p>
                <p className="text-xs font-semibold">— Hasri, Managing Director & Founder</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 sm:py-20 bg-[#F7F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            
            <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] mb-6">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#10243A] mb-4">Our Vision</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To be Sri Lanka’s most trusted and respected luxury travel brand, renowned for exceptional customer satisfaction, cultural authenticity, and sustainable tourism practices.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#167D65]/10 flex items-center justify-center text-[#167D65] mb-6">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#10243A] mb-4">Our Mission</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To deliver seamless, safe, and unforgettable holiday experiences by pairing meticulous planning with warm Sri Lankan hospitality, immaculate private transport, and expert guidance.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Travelers Trust Us */}
      <section className="py-12 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">Commitment to Excellence</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#10243A] font-serif mb-4">Why Travelers Trust AL Tawi Travels</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            
            <div className="bg-[#F7F8FA] p-6 sm:p-8 rounded-2xl border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-[#167D65] text-white flex items-center justify-center mb-6 font-bold font-serif">
                01
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">Immaculate Private Fleet</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our vehicles are meticulously maintained, fully air-conditioned, and equipped with modern comforts to ensure smooth mountain and coastal journeys.
              </p>
            </div>

            <div className="bg-[#F7F8FA] p-6 sm:p-8 rounded-2xl border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-[#167D65] text-white flex items-center justify-center mb-6 font-bold font-serif">
                02
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">Expert Chauffeur Guides</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our professional driver-guides are licensed, knowledgeable, courteous, and dedicated to your safety and comfort at every turn.
              </p>
            </div>

            <div className="bg-[#F7F8FA] p-6 sm:p-8 rounded-2xl border border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-[#167D65] text-white flex items-center justify-center mb-6 font-bold font-serif">
                03
              </div>
              <h3 className="text-xl font-bold font-serif text-[#10243A] mb-3">Tailor-Made Flexibility</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We customize every itinerary to suit your family, couple, or solo travel pace, ensuring you see exactly what you desire.
              </p>
            </div>

          </div>

          <div className="mt-10 sm:mt-16 text-center">
            <button
              onClick={() => { setCurrentTab('packages'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full sm:w-auto bg-[#10243A] hover:bg-[#167D65] text-white px-8 py-4 rounded-xl font-medium text-sm transition-colors shadow-md min-h-[44px]"
            >
              Explore Our Tour Packages
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
