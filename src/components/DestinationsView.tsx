/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, MapPin, X, ArrowRight, CheckCircle, Phone, Compass } from 'lucide-react';
import { DESTINATIONS, Destination } from '../data';

interface DestinationsViewProps {
  selectedDestinationId: string | null;
  onClearSelectedDestination: () => void;
}

export default function DestinationsView({ selectedDestinationId, onClearSelectedDestination }: DestinationsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [activeModalDest, setActiveModalDest] = useState<Destination | null>(
    selectedDestinationId ? DESTINATIONS.find(d => d.id === selectedDestinationId) || null : null
  );

  const regions = ['All', 'Hill Country', 'Cultural Triangle', 'Coastal & Beach', 'Wildlife & Nature'];

  const filteredDestinations = DESTINATIONS.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dest.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          dest.attractions.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const getWhatsAppUrl = (destName: string) => {
    const msg = encodeURIComponent(`Hello AL Tawi Travels! I am interested in visiting ${destName} in Sri Lanka. Please share tour details.`);
    return `https://wa.me/94774142153?text=${msg}`;
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/src/assets/images/destinations_sri_lanka_1797251059079.jpg"
            alt="Sri Lanka destinations"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">Island Wonders</span>
          <h1 className="text-4xl sm:text-5xl font-bold font-serif mb-4">Sri Lanka Destinations</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light">
            Explore 12 of Sri Lanka's most breathtaking locations, from misty mountain highlands and ancient cultural capitals to golden tropical beaches.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 mb-12">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 border border-slate-200">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search destinations or attractions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#167D65]"
              />
            </div>

            {/* Region Tabs (Interactive Filter Controls) */}
            <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3.5 sm:px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                    selectedRegion === reg
                      ? 'bg-[#10243A] text-white shadow-sm'
                      : 'bg-[#F7F8FA] text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 bg-[#10243A]/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                  {dest.region}
                </span>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-2xl font-bold font-serif">{dest.name}</h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">
                  {dest.description}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <span className="text-xs font-semibold text-[#10243A] uppercase tracking-wider block">Main Attractions:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {dest.attractions.slice(0, 3).map((attr, idx) => (
                      <span key={idx} className="text-xs bg-[#F7F8FA] text-slate-700 px-2.5 py-1 rounded-md border border-slate-200">
                        {attr}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setActiveModalDest(dest)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#167D65] hover:text-[#10243A] transition-colors"
                  >
                    <span>Explore Destination</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={getWhatsAppUrl(dest.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 shadow-sm transition-colors"
                  >
                    <Phone className="w-3 h-3 fill-current" />
                    <span>Inquire</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <Compass className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-[#10243A] mb-1">No destinations found</h3>
            <p className="text-sm text-slate-500">Try adjusting your search query or region filter.</p>
          </div>
        )}
      </div>

      {/* Destination Detail Modal */}
      {activeModalDest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setActiveModalDest(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-52 sm:h-72">
              <img
                src={activeModalDest.image}
                alt={activeModalDest.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <span className="bg-[#167D65] text-white px-3 py-1 rounded-full text-xs font-medium inline-block mb-2">
                  {activeModalDest.region}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif">{activeModalDest.name}</h2>
                <p className="text-xs text-slate-200 mt-1">{activeModalDest.tagline}</p>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#10243A] mb-2">Overview</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{activeModalDest.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[#F7F8FA] p-5 rounded-2xl border border-slate-200">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-[#10243A] mb-3">Main Attractions</h4>
                  <ul className="space-y-2">
                    {activeModalDest.attractions.map((attr, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle className="w-4 h-4 text-[#167D65] shrink-0" />
                        <span>{attr}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#F7F8FA] p-5 rounded-2xl border border-slate-200">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-[#10243A] mb-3">Best Experiences</h4>
                  <ul className="space-y-2">
                    {activeModalDest.bestExperiences.map((exp, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Compass className="w-4 h-4 text-[#D6AE62] shrink-0" />
                        <span>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-500">Plan a customized tour including {activeModalDest.name} with Hasri.</span>
                <a
                  href={getWhatsAppUrl(activeModalDest.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Book {activeModalDest.name} Tour via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
