/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageCircle, Clock, Globe, ShieldCheck, User } from 'lucide-react';
import { BLUEPRINT_LIMITS, clipString, db, handleFirestoreError, OperationType } from '../firebase';
import OfficeMap from './OfficeMap';

export default function ContactView() {
  const [directorImgError, setDirectorImgError] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    travelDate: '',
    travelers: '2',
    destination: 'Sigiriya & Cultural Triangle',
    message: '',
  });

  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    try {
      await addDoc(collection(db, 'inquiries'), {
        fullName: clipString(formData.fullName, BLUEPRINT_LIMITS.inquiry.fullName),
        email: clipString(formData.email, BLUEPRINT_LIMITS.inquiry.email),
        phone: clipString(formData.phone, BLUEPRINT_LIMITS.inquiry.phone),
        inquiryType: 'tour',
        subject: clipString(formData.destination, BLUEPRINT_LIMITS.inquiry.subject),
        travelDate: clipString(formData.travelDate, BLUEPRINT_LIMITS.inquiry.travelDate),
        travelers: clipString(formData.travelers, BLUEPRINT_LIMITS.inquiry.travelers),
        message: clipString(formData.message, BLUEPRINT_LIMITS.inquiry.message),
        status: 'new',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'inquiries');
    } finally {
      setSubmitting(false);
    }

    const whatsappMsg = encodeURIComponent(
      `Hello AL Tawi Travels! New Inquiry:\n- Name: ${formData.fullName}\n- Email: ${formData.email}\n- Phone: ${formData.phone}\n- Travel Date: ${formData.travelDate}\n- Travelers: ${formData.travelers}\n- Destination: ${formData.destination}\n- Message: ${formData.message}`
    );
    setSubmittedWhatsappUrl(`https://wa.me/94774142153?text=${whatsappMsg}`);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      travelDate: '',
      travelers: '2',
      destination: 'Sigiriya & Cultural Triangle',
      message: '',
    });
  };

  const whatsappDirectUrl =
    'https://wa.me/94774142153?text=' +
    encodeURIComponent('Hello AL Tawi Travels! I am inquiring from your website contact page.');

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-12 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="/src/assets/images/hero_sri_lanka_1797251058925.jpg"
            alt="Contact AL Tawi Travels"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif mb-4">Contact AL Tawi Travels</h1>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-light">
            Have questions about GCC employment visas, flight tickets, or custom Sri Lanka tours? Reach out to Hasri and our Kurunagala team today.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column: Contact Details */}
          <div className="space-y-8">
            {/* Managing Director Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-5">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#10243A] shrink-0 border-2 border-[#D6AE62]/40 flex items-center justify-center">
                {!directorImgError ? (
                  <img
                    src="/assets/aistudio/PHOTO-2026-12-14-16-03-37_836dc7cf.jpg"
                    alt="Hasri - Managing Director, AL Tawi Travels"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={() => setDirectorImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#D6AE62] bg-gradient-to-br from-[#10243A] to-[#167D65]">
                    <User className="w-8 h-8" />
                  </div>
                )}
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#167D65] font-semibold block">
                  Managing Director
                </span>
                <h3 className="text-xl font-bold font-serif text-[#10243A]">Hasri</h3>
                <p className="text-xs text-slate-600 mt-0.5">AL Tawi Travels · L L NO 2465</p>
                <a
                  href="https://wa.me/94774142153"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#167D65] hover:text-[#10243A] mt-2 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>+94 77 414 2153</span>
                </a>
              </div>
            </div>

            <div className="bg-[#10243A] text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D6AE62] font-semibold block mb-1">
                  Company Details
                </span>
                <h3 className="text-2xl font-bold font-serif">AL Tawi Travels</h3>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#D6AE62]">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-white font-medium block">Managing Director</span>
                    <span>Hasri</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#D6AE62]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-white font-medium block">Phone / WhatsApp</span>
                    <a
                      href="https://wa.me/94774142153"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#25D366] transition-colors"
                    >
                      +94 77 414 2153
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#D6AE62]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-white font-medium block">Email Address</span>
                    <span>altawimsm@yahoo.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#D6AE62]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-white font-medium block">Office Address</span>
                    <span>48/1/1, First Floor, Dambulla Road, Kurunagala</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#D6AE62]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-white font-medium block">Govt. Approved Agency</span>
                    <span>License No: L L NO 2465</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5 text-[#D6AE62]">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-white font-medium block">Business Hours</span>
                    <span>24/7 Available for Bookings & Support</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Chat Instantly on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="text-lg font-bold font-serif text-[#10243A]">Connect With Us</h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Follow AL Tawi Travels for GCC job openings, worker flight promos, and Sri Lankan travel inspiration.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <span className="w-10 h-10 rounded-xl bg-[#10243A] text-white flex items-center justify-center font-bold text-xs cursor-pointer hover:bg-[#167D65] transition-colors">
                  Fb
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#10243A] text-white flex items-center justify-center font-bold text-xs cursor-pointer hover:bg-[#167D65] transition-colors">
                  Ig
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#10243A] text-white flex items-center justify-center font-bold text-xs cursor-pointer hover:bg-[#167D65] transition-colors">
                  Tw
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#10243A] text-white flex items-center justify-center font-bold text-xs cursor-pointer hover:bg-[#167D65] transition-colors">
                  Yt
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Inquiry Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-200 shadow-xl">
              <h3 className="text-2xl font-bold font-serif text-[#10243A] mb-2">Send an Inquiry to Hasri</h3>
              <p className="text-slate-600 text-sm mb-8">
                Fill out the form below with your travel or visa plans. Your inquiry is saved in our desk inbox and ready to share on WhatsApp.
              </p>

              {submittedWhatsappUrl ? (
                <div className="bg-[#167D65]/10 border border-[#167D65]/30 text-[#167D65] p-6 rounded-2xl text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#167D65] mx-auto" />
                  <h4 className="text-lg font-bold font-serif">Inquiry Submitted Successfully!</h4>
                  <p className="text-xs text-slate-700">
                    Your inquiry has been saved for Hasri & our Kurunagala team. Click below to also message us directly on WhatsApp.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-md"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsappUrl(null)}
                      className="text-xs font-semibold text-slate-600 hover:text-[#10243A] px-4 py-2"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={BLUEPRINT_LIMITS.inquiry.fullName}
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        maxLength={BLUEPRINT_LIMITS.inquiry.email}
                        placeholder="e.g. sarah@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={6}
                        maxLength={BLUEPRINT_LIMITS.inquiry.phone}
                        placeholder="e.g. +94 77 123 4567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">
                        Estimated Travel Date
                      </label>
                      <input
                        type="date"
                        value={formData.travelDate}
                        onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">
                        Number of Travelers
                      </label>
                      <select
                        value={formData.travelers}
                        onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      >
                        <option value="1">1 Person (Solo)</option>
                        <option value="2">2 Persons (Couple)</option>
                        <option value="3-4">3 - 4 Persons (Family)</option>
                        <option value="5+">5+ Persons (Group)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">
                        Primary Destination / Service
                      </label>
                      <select
                        value={formData.destination}
                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      >
                        <option value="GCC Work Visa Consultation">GCC Work Visa Consultation</option>
                        <option value="Flight Ticket Reservation">Flight Ticket Reservation</option>
                        <option value="Sigiriya & Cultural Triangle">Sigiriya & Cultural Triangle</option>
                        <option value="Hill Country (Ella & Nuwara Eliya)">Hill Country (Ella & Nuwara Eliya)</option>
                        <option value="Yala Wildlife Safari">Yala Wildlife Safari</option>
                        <option value="Mirissa & Southern Beaches">Mirissa & Southern Beaches</option>
                        <option value="7 Days Sri Lanka Adventure">7 Days Sri Lanka Adventure</option>
                        <option value="10 Days Complete Experience">10 Days Complete Experience</option>
                        <option value="Custom Itinerary">Custom Itinerary</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Your Message / Special Requests
                    </label>
                    <textarea
                      rows={4}
                      required
                      maxLength={BLUEPRINT_LIMITS.inquiry.message}
                      placeholder="Tell us about your visa documents, flight details, or tour preferences..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#167D65] hover:bg-[#136652] disabled:opacity-60 text-white py-4 rounded-xl font-semibold text-base shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>{submitting ? 'Saving Inquiry...' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Google Maps Office Location */}
        <OfficeMap />
      </div>
    </div>
  );
}
