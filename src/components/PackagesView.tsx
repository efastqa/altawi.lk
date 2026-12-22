/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Clock, CheckCircle, Phone, X, Sparkles, Send } from 'lucide-react';
import { TOUR_PACKAGES, TourPackage } from '../data';
import { BLUEPRINT_LIMITS, clipString, db, handleFirestoreError, OperationType } from '../firebase';

interface PackagesViewProps {
  selectedPackageId: string | null;
}

export default function PackagesView({ selectedPackageId }: PackagesViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalPkg, setActiveModalPkg] = useState<TourPackage | null>(
    selectedPackageId ? TOUR_PACKAGES.find(p => p.id === selectedPackageId) || null : null
  );
  const [customModalOpen, setCustomModalOpen] = useState(false);

  // Custom tour form state
  const [customName, setCustomName] = useState('');
  const [customPhone, setCustomPhone] = useState('');
  const [customDays, setCustomDays] = useState('7');
  const [customTravelers, setCustomTravelers] = useState('2');
  const [customInterests, setCustomInterests] = useState('Wildlife & Beaches');
  const [customWhatsappUrl, setCustomWhatsappUrl] = useState<string | null>(null);
  const [customSubmitting, setCustomSubmitting] = useState(false);

  const categories = ['All', 'Highlights', 'Hill Country', 'Adventure', 'Complete', 'Grand'];

  const filteredPackages = TOUR_PACKAGES.filter(pkg => {
    if (selectedCategory === 'All') return true;
    return pkg.category === selectedCategory;
  });

  const getWhatsAppUrl = (pkgTitle: string, duration: string) => {
    const msg = encodeURIComponent(`Hello AL Tawi Travels! I am interested in booking the "${pkgTitle}" (${duration}). Please share more details and pricing.`);
    return `https://wa.me/94774142153?text=${msg}`;
  };

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (customSubmitting) return;
    setCustomSubmitting(true);

    try {
      await addDoc(collection(db, 'inquiries'), {
        fullName: clipString(customName, BLUEPRINT_LIMITS.inquiry.fullName),
        phone: clipString(customPhone, BLUEPRINT_LIMITS.inquiry.phone),
        email: '',
        inquiryType: 'tour',
        subject: clipString(`Custom ${customDays}-Day Sri Lanka Tour`, BLUEPRINT_LIMITS.inquiry.subject),
        travelDate: '',
        travelers: clipString(customTravelers, BLUEPRINT_LIMITS.inquiry.travelers),
        message: clipString(customInterests, BLUEPRINT_LIMITS.inquiry.message),
        status: 'new',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'inquiries');
    } finally {
      setCustomSubmitting(false);
    }

    const msg = encodeURIComponent(`Hello AL Tawi Travels! I would like to request a Custom Tour:\n- Name: ${customName}\n- Phone: ${customPhone}\n- Duration: ${customDays} Days\n- Travelers: ${customTravelers}\n- Interests: ${customInterests}`);
    setCustomWhatsappUrl(`https://wa.me/94774142153?text=${msg}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/src/assets/images/hero_sri_lanka_1797251058925.jpg"
            alt="Sri Lanka tour packages"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">Curated Journeys</span>
          <h1 className="text-4xl sm:text-5xl font-bold font-serif mb-4">Sri Lanka Tour Packages</h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light">
            From 3-day highlights to 14-day grand island explorations, crafted for comfort, adventure, and timeless memories.
          </p>
          <div className="mt-8">
            <button
              onClick={() => setCustomModalOpen(true)}
              className="bg-[#D6AE62] hover:bg-[#c29b52] text-[#10243A] px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Request a Customized Tour</span>
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-10 sm:mb-12">
        <div className="bg-white rounded-2xl shadow-lg p-3 sm:p-4 border border-slate-200 flex flex-wrap items-center justify-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                selectedCategory === cat
                  ? 'bg-[#10243A] text-white shadow-sm font-semibold'
                  : 'bg-[#F7F8FA] text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'All' ? 'All Packages' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Tour Packages Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-[#D6AE62] text-[#10243A] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-bold font-serif">{pkg.title}</h3>
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-[#10243A] uppercase tracking-wider block">Key Highlights:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pkg.highlights.map((h, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle className="w-4 h-4 text-[#167D65] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-4 border-t border-slate-100 bg-[#F7F8FA] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 block">Pricing</span>
                  <span className="text-sm font-bold text-[#10243A] uppercase tracking-wider">{pkg.priceNote}</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveModalPkg(pkg)}
                    className="flex-1 sm:flex-none bg-white hover:bg-slate-100 text-[#10243A] border border-slate-300 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                  >
                    View Itinerary
                  </button>
                  <a
                    href={getWhatsAppUrl(pkg.title, pkg.duration)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-none bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Book via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Package Itinerary Modal */}
      {activeModalPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setActiveModalPkg(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-52 sm:h-64">
              <img
                src={activeModalPkg.image}
                alt={activeModalPkg.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <span className="bg-[#D6AE62] text-[#10243A] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block mb-2">
                  {activeModalPkg.duration}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif">{activeModalPkg.title}</h2>
              </div>
            </div>

            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#10243A] mb-2">Package Overview</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{activeModalPkg.description}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#10243A] mb-4">Suggested Day-by-Day Itinerary</h4>
                <div className="space-y-4">
                  {activeModalPkg.itinerary.map((dayItem) => (
                    <div key={dayItem.day} className="bg-[#F7F8FA] p-4 rounded-xl border border-slate-200">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="bg-[#167D65] text-white px-2 py-0.5 rounded text-[10px] font-bold">
                          Day {dayItem.day}
                        </span>
                        <h5 className="font-bold text-[#10243A] text-sm font-serif">{dayItem.title}</h5>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed pl-1">{dayItem.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-slate-500">Price: <strong className="text-[#10243A]">{activeModalPkg.priceNote}</strong></span>
                <a
                  href={getWhatsAppUrl(activeModalPkg.title, activeModalPkg.duration)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Book This Package via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Tour Request Modal */}
      {customModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setCustomModalOpen(false)}
              className="absolute top-4 right-4 z-10 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-full transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#10243A] text-white p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D6AE62]/20 text-[#D6AE62] text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bespoke Itinerary</span>
              </div>
              <h3 className="text-2xl font-bold font-serif mb-1">Request a Custom Tour</h3>
              <p className="text-xs text-slate-300">Tell Hasri what you'd like to experience in Sri Lanka, and we will craft the perfect holiday.</p>
            </div>

            <form onSubmit={handleCustomSubmit} className="p-6 sm:p-8 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={BLUEPRINT_LIMITS.inquiry.fullName}
                  placeholder="e.g. David Smith"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp Number *</label>
                <input
                  type="text"
                  required
                  minLength={6}
                  maxLength={BLUEPRINT_LIMITS.inquiry.phone}
                  placeholder="e.g. +44 7123 456789"
                  value={customPhone}
                  onChange={(e) => setCustomPhone(e.target.value)}
                  className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Days</label>
                  <select
                    value={customDays}
                    onChange={(e) => setCustomDays(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  >
                    <option value="3">3 Days</option>
                    <option value="5">5 Days</option>
                    <option value="7">7 Days</option>
                    <option value="10">10 Days</option>
                    <option value="14">14 Days</option>
                    <option value="21">21+ Days</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Number of Travelers</label>
                  <select
                    value={customTravelers}
                    onChange={(e) => setCustomTravelers(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  >
                    <option value="1">1 Person (Solo)</option>
                    <option value="2">2 Persons (Couple)</option>
                    <option value="4">3 - 4 Persons (Family)</option>
                    <option value="6">5+ Persons (Group)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Main Interests & Preferences</label>
                <textarea
                  rows={3}
                  placeholder="e.g. Wildlife safaris in Yala, tea country train ride, beach resort in Mirissa"
                  value={customInterests}
                  onChange={(e) => setCustomInterests(e.target.value)}
                  className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                />
              </div>

              {customWhatsappUrl ? (
                <div className="bg-[#167D65]/10 border border-[#167D65]/30 text-[#167D65] p-5 rounded-xl text-center space-y-3">
                  <p className="text-sm font-semibold">Custom tour inquiry saved for Hasri!</p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={customWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md"
                    >
                      <Phone className="w-3.5 h-3.5 fill-current" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomWhatsappUrl(null);
                        setCustomModalOpen(false);
                      }}
                      className="text-xs font-semibold text-slate-600 hover:text-[#10243A]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={customSubmitting}
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] disabled:opacity-60 text-white py-3.5 rounded-xl font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{customSubmitting ? 'Saving Request...' : 'Submit Custom Tour Request'}</span>
                </button>
              )}
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
