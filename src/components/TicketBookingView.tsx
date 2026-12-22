/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { addDoc, collection, limit, onSnapshot, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { Plane, FileText, CheckCircle2, Phone, Send, Briefcase, Tag, X, Lock, Calculator } from 'lucide-react';
import { GCC_WORK_VISAS } from '../data';
import { BLUEPRINT_LIMITS, clipString, db, handleFirestoreError, OperationType, useFirebase } from '../firebase';
import type { JobVacancy, TicketOffer } from './AdminView';
import VisaChecklistAndFaq from './VisaChecklistAndFaq';

const DEFAULT_VACANCIES: JobVacancy[] = [
  {
    id: 'default-1',
    title: 'Construction Supervisor / Foreman',
    country: 'United Arab Emirates (UAE)',
    salary: 'AED 3,500 - 4,500 + Food & Accom.',
    description: 'Urgent requirement for reputed contracting company in Dubai. Minimum 3 years GCC experience.',
    deadline: '2027-01-30',
  },
  {
    id: 'default-2',
    title: 'Hospitality Waiter & Housekeeping Staff',
    country: 'Saudi Arabia (KSA)',
    salary: 'SAR 2,200 + Free Accommodation & Transport',
    description: 'Luxury hotel chain in Riyadh and Jeddah. English communication required.',
    deadline: '2027-02-15',
  },
  {
    id: 'default-3',
    title: 'Heavy Vehicle Drivers (LHV / Bus)',
    country: 'Qatar',
    salary: 'QAR 3,000 + Overtime & Benefits',
    description: 'Doha transport corporation. Valid GCC or Sri Lankan heavy license required.',
    deadline: '2027-02-28',
  },
];

const DEFAULT_OFFERS: TicketOffer[] = [
  {
    id: 'default-1',
    route: 'Colombo (CMB) to Dubai (DXB)',
    airline: 'Emirates / Flydubai',
    price: 'Special Expat Fare',
    validUntil: '2027-01-15',
    details: 'Includes 40kg baggage allowance. Ideal for GCC work visa holders.',
  },
  {
    id: 'default-2',
    route: 'Colombo (CMB) to Riyadh (RUH)',
    airline: 'Saudia / SriLankan',
    price: 'Discounted Worker Rate',
    validUntil: '2027-01-30',
    details: 'Direct flight with hot meal and free seat selection.',
  },
];

interface TicketBookingViewProps {
  setCurrentTab: (tab: string) => void;
}

export default function TicketBookingView({ setCurrentTab }: TicketBookingViewProps) {
  const { isAdmin } = useFirebase();
  const [bookingType, setBookingType] = useState<'flight' | 'visa' | 'vacancies' | 'offers'>('flight');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [travelRoute, setTravelRoute] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [visaCountry, setVisaCountry] = useState('UAE (United Arab Emirates)');
  const [routeError, setRouteError] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Admin Commission Calculator state (hidden from public, visible only to logged-in admin)
  const [calcBaseFare, setCalcBaseFare] = useState<number>(320);
  const [calcCommissionRate, setCalcCommissionRate] = useState<number>(8);
  const [calcRoute, setCalcRoute] = useState('Colombo to Dubai (DXB)');
  const [calcClass, setCalcClass] = useState<'economy' | 'business'>('economy');

  const popularRoutes = [
    { label: 'CMB → Dubai (DXB)', value: 'Colombo (CMB) to Dubai (DXB)' },
    { label: 'CMB → Riyadh (RUH)', value: 'Colombo (CMB) to Riyadh (RUH)' },
    { label: 'CMB → Jeddah (JED)', value: 'Colombo (CMB) to Jeddah (JED)' },
    { label: 'CMB → Doha (DOH)', value: 'Colombo (CMB) to Doha (DOH)' },
    { label: 'CMB → Muscat (MCT)', value: 'Colombo (CMB) to Muscat (MCT)' },
    { label: 'CMB → Kuwait (KWI)', value: 'Colombo (CMB) to Kuwait (KWI)' },
    { label: 'CMB → Bahrain (BAH)', value: 'Colombo (CMB) to Bahrain (BAH)' },
  ];

  const [vacancies, setVacancies] = useState<JobVacancy[]>(DEFAULT_VACANCIES);
  const [offers, setOffers] = useState<TicketOffer[]>(DEFAULT_OFFERS);

  useEffect(() => {
    const vacQuery = query(collection(db, 'vacancies'), orderBy('createdAt', 'desc'), limit(50));
    const unsubVac = onSnapshot(
      vacQuery,
      (snap) => {
        if (!snap.empty) {
          setVacancies(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<JobVacancy, 'id'>),
            }))
          );
        }
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'vacancies');
      }
    );

    const offQuery = query(collection(db, 'offers'), orderBy('createdAt', 'desc'), limit(50));
    const unsubOff = onSnapshot(
      offQuery,
      (snap) => {
        if (!snap.empty) {
          setOffers(
            snap.docs.map((d) => ({
              id: d.id,
              ...(d.data() as Omit<TicketOffer, 'id'>),
            }))
          );
        }
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'offers');
      }
    );

    return () => {
      unsubVac();
      unsubOff();
    };
  }, []);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const isFlight = bookingType === 'flight';
    const trimmedRoute = travelRoute.trim();

    if (isFlight && trimmedRoute.length < 2) {
      setRouteError('Please enter your travel route (at least 2 characters).');
      return;
    }

    setRouteError(null);
    setSubmitting(true);

    const subject = isFlight ? trimmedRoute : visaCountry;

    try {
      await addDoc(collection(db, 'inquiries'), {
        fullName: clipString(fullName, BLUEPRINT_LIMITS.inquiry.fullName),
        phone: clipString(phone, BLUEPRINT_LIMITS.inquiry.phone),
        email: clipString(email || '', BLUEPRINT_LIMITS.inquiry.email),
        inquiryType: isFlight ? 'flight' : 'visa',
        subject: clipString(subject, BLUEPRINT_LIMITS.inquiry.subject),
        travelDate: clipString(isFlight ? travelDate : '', BLUEPRINT_LIMITS.inquiry.travelDate),
        travelers: '1',
        message: clipString(
          isFlight
            ? `Flight inquiry for route: ${trimmedRoute}`
            : `GCC work visa inquiry for country: ${visaCountry}`,
          BLUEPRINT_LIMITS.inquiry.message
        ),
        status: 'new',
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'inquiries');
    } finally {
      setSubmitting(false);
    }

    const msg = encodeURIComponent(
      isFlight
        ? `Hello AL Tawi Travels! Flight Ticket Booking Inquiry:\n- Name: ${fullName}\n- Phone: ${phone}\n- Email: ${email}\n- Route: ${trimmedRoute}\n- Date: ${travelDate}`
        : `Hello AL Tawi Travels! GCC Work Visa Inquiry:\n- Name: ${fullName}\n- Phone: ${phone}\n- Email: ${email}\n- Country: ${visaCountry}`
    );

    setSubmittedWhatsappUrl(`https://wa.me/94774142153?text=${msg}`);
    setFullName('');
    setPhone('');
    setEmail('');
    setTravelRoute('');
    setTravelDate('');
  };

  const calculatedCommission = Math.round(((calcBaseFare * calcCommissionRate) / 100) * 100) / 100;
  const calculatedTotal = Math.round((calcBaseFare + calculatedCommission) * 100) / 100;

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      {/* Page Header */}
      <section className="bg-[#10243A] text-white py-12 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="/src/assets/images/flight_ticket_booking_1797251432251.jpg"
            alt="Flight ticket booking and visas"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D6AE62] block mb-3">
            Global Air Travel, Visas & Job Vacancies
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif mb-4">
            GCC Visas, Ticket Bookings & Job Vacancies
          </h1>
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-light">
            Instant airline ticketing, verified GCC work visas, and live job vacancies updated by AL Tawi Travels.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16 space-y-12 sm:space-y-16">
        {/* Toggle between Tabs (2x2 Grid on Phone, Single Row on Tablet/Desktop) */}
        <div className="flex justify-center">
          <div className="bg-white p-1.5 rounded-2xl shadow-lg border border-slate-200 grid grid-cols-2 sm:inline-flex gap-1.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => {
                setBookingType('flight');
                setSubmittedWhatsappUrl(null);
              }}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                bookingType === 'flight'
                  ? 'bg-[#10243A] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Plane className="w-4 h-4 shrink-0" />
              <span>Flight Tickets</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setBookingType('visa');
                setSubmittedWhatsappUrl(null);
              }}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                bookingType === 'visa'
                  ? 'bg-[#167D65] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>GCC Work Visas</span>
            </button>
            <button
              type="button"
              onClick={() => setBookingType('vacancies')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                bookingType === 'vacancies'
                  ? 'bg-[#10243A] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-4 h-4 shrink-0" />
              <span>Vacancies ({vacancies.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setBookingType('offers')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap min-h-[44px] ${
                bookingType === 'offers'
                  ? 'bg-[#D6AE62] text-[#10243A] shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Tag className="w-4 h-4 shrink-0" />
              <span>Offers ({offers.length})</span>
            </button>
          </div>
        </div>

        {/* Section Content based on active tab */}
        {bookingType === 'flight' ? (
          <div className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
                  Fast & Secure Ticketing
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#10243A] mb-4">
                  International & GCC Flight Ticket Bookings
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  AL Tawi Travels provides competitive airfares on major international airlines including Emirates, Qatar Airways, Saudia, Etihad, SriLankan Airlines, and Gulf Air. Whether you are traveling for tourism or returning to your job in the Gulf, we secure the best rates with flexible baggage allowances.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    'Special one-way & return fares for GCC work visa holders',
                    'Instant e-ticket issuance & confirmation',
                    'Extra baggage allowance options included',
                    '24/7 flight change and support assistance',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-[#167D65] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/94774142153?text=Hello%20AL%20Tawi%20Travels!%20I%20would%20like%20to%20book%20a%20flight%20ticket."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-7 sm:px-8 py-3.5 rounded-xl font-semibold text-sm shadow-md inline-flex items-center justify-center gap-2 transition-all min-h-[48px]"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Book Flight Ticket via WhatsApp</span>
                </a>
              </div>

              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/src/assets/images/flight_ticket_booking_1797251432251.jpg"
                  alt="Flight Ticket Booking"
                  className="w-full h-60 sm:h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Admin-Only Commission Calculator Widget */}
            {isAdmin ? (
              <div className="bg-gradient-to-br from-[#10243A] to-[#164269] text-white rounded-3xl p-5 sm:p-10 shadow-2xl border-2 border-[#D6AE62] max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#D6AE62]/20 flex items-center justify-center text-[#D6AE62]">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D6AE62] block">
                        Restricted Staff Tool
                      </span>
                      <h3 className="text-xl font-bold font-serif">Admin Commission & Pricing Calculator</h3>
                    </div>
                  </div>
                  <span className="bg-[#167D65] text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Staff Only View
                  </span>
                </div>

                <p className="text-slate-300 text-xs">
                  This calculator is hidden from public website visitors. Use this tool internally to calculate agency commission markup and net worker pricing before confirming quotes.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/10 p-5 rounded-2xl backdrop-blur-md border border-white/15">
                  <div>
                    <label htmlFor="staff-calc-route" className="block text-xs font-semibold text-[#D6AE62] mb-1.5">Select Route</label>
                    <select
                      id="staff-calc-route"
                      value={calcRoute}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCalcRoute(val);
                        let est = 320;
                        if (val.includes('Riyadh') || val.includes('Jeddah')) est = 340;
                        if (val.includes('Doha')) est = 310;
                        if (val.includes('London')) est = 650;
                        if (calcClass === 'business') est = est * 2.4;
                        setCalcBaseFare(Math.round(est));
                      }}
                      className="w-full bg-[#10243A] border border-white/20 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D6AE62]"
                    >
                      <option value="Colombo to Dubai (DXB)">Colombo → Dubai (DXB)</option>
                      <option value="Colombo to Riyadh (RUH)">Colombo → Riyadh (RUH)</option>
                      <option value="Colombo to Jeddah (JED)">Colombo → Jeddah (JED)</option>
                      <option value="Colombo to Doha (DOH)">Colombo → Doha (DOH)</option>
                      <option value="Colombo to Muscat (MCT)">Colombo → Muscat (MCT)</option>
                      <option value="Colombo to London (LHR)">Colombo → London (LHR)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="staff-calc-class" className="block text-xs font-semibold text-[#D6AE62] mb-1.5">Travel Class</label>
                    <select
                      id="staff-calc-class"
                      value={calcClass}
                      onChange={(e) => {
                        const cls = e.target.value as 'economy' | 'business';
                        setCalcClass(cls);
                        let cur = calcBaseFare;
                        if (cls === 'business') cur = cur * 2.2;
                        else cur = cur / 2.2;
                        setCalcBaseFare(Math.round(cur));
                      }}
                      className="w-full bg-[#10243A] border border-white/20 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D6AE62]"
                    >
                      <option value="economy">Economy (Expat / Worker Special)</option>
                      <option value="business">Business Class</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="staff-calc-base" className="block text-xs font-semibold text-[#D6AE62] mb-1.5">Airline Base Fare ($ USD)</label>
                    <input
                      id="staff-calc-base"
                      type="number"
                      value={calcBaseFare}
                      onChange={(e) => setCalcBaseFare(parseFloat(e.target.value) || 0)}
                      className="w-full bg-[#10243A] border border-white/20 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D6AE62]"
                    />
                  </div>

                  <div>
                    <label htmlFor="staff-calc-comm" className="block text-xs font-semibold text-[#D6AE62] mb-1.5">Agency Commission % (Markup)</label>
                    <select
                      id="staff-calc-comm"
                      value={calcCommissionRate}
                      onChange={(e) => setCalcCommissionRate(parseFloat(e.target.value) || 8)}
                      className="w-full bg-[#10243A] border border-white/20 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D6AE62]"
                    >
                      <option value="5">5% (Standard Volume Tier)</option>
                      <option value="8">8% (Standard Expat Agency Rate)</option>
                      <option value="10">10% (Preferred Agency Rate)</option>
                      <option value="12">12% (Group / Corporate Booking Tier)</option>
                    </select>
                  </div>
                </div>

                <div className="bg-[#10243A] p-5 rounded-2xl border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Airline Base Cost:</span>
                    <span className="font-semibold text-white">${calcBaseFare.toFixed(2)} USD</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>Agency Commission Earnings ({calcCommissionRate}%):</span>
                    <span className="font-semibold text-[#D6AE62]">+${calculatedCommission.toFixed(2)} USD</span>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm sm:text-base font-bold">
                    <span className="text-white">Total Customer Quote:</span>
                    <span className="text-[#25D366]">${calculatedTotal.toFixed(2)} USD</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setTravelRoute(calcRoute);
                    window.scrollTo({ top: 750, behavior: 'smooth' });
                  }}
                  className="w-full bg-[#D6AE62] hover:bg-[#c49d53] text-[#10243A] font-bold py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Transfer Route to Public Inquiry Form</span>
                </button>
              </div>
            ) : (
              <div className="bg-slate-100 border border-slate-200 rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-xl bg-slate-200 flex items-center justify-center text-slate-600 shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-serif text-[#10243A]">Staff Commission Calculator (Restricted)</h4>
                    <p className="text-xs text-slate-500">Log in to the Admin Portal to access internal pricing & commission markup tools.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentTab('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto bg-[#10243A] hover:bg-[#167D65] text-white px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shadow-sm transition-all min-h-[44px]"
                >
                  Staff Login
                </button>
              </div>
            )}

            {/* Flight Booking Form Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-10 lg:p-12 border border-slate-200 shadow-xl max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold font-serif text-[#10243A] mb-2 text-center">
                Quick Flight Ticket Inquiry
              </h3>
              <p className="text-slate-600 text-xs text-center mb-8">
                Submit your travel details to save your inquiry with our desk and continue on WhatsApp.
              </p>

              {submittedWhatsappUrl ? (
                <div className="bg-[#167D65]/10 border border-[#167D65]/30 text-[#167D65] p-6 rounded-2xl text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#167D65] mx-auto" />
                  <h4 className="text-lg font-bold font-serif">Inquiry Saved Successfully!</h4>
                  <p className="text-xs text-slate-700">
                    Your flight ticket request has been logged for our team. Continue to WhatsApp for live fare quotes.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-md"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsappUrl(null)}
                      className="text-xs font-semibold text-slate-600 hover:text-[#10243A] px-4 py-2"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={BLUEPRINT_LIMITS.inquiry.fullName}
                        placeholder="e.g. Mohamed Rameez"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label htmlFor="flight-travel-route" className="block text-xs font-semibold text-slate-700">
                          Travel Route (Type any route or tap a quick option) *
                        </label>
                        {travelRoute && (
                          <button
                            type="button"
                            onClick={() => {
                              setTravelRoute('');
                              setRouteError(null);
                            }}
                            className="text-[11px] font-medium text-slate-500 hover:text-[#10243A] inline-flex items-center gap-1"
                          >
                            <X className="w-3 h-3" />
                            <span>Clear</span>
                          </button>
                        )}
                      </div>
                      <input
                        id="flight-travel-route"
                        type="text"
                        list="popular-flight-routes"
                        required
                        minLength={2}
                        maxLength={BLUEPRINT_LIMITS.inquiry.subject}
                        placeholder="Type any route (e.g. Colombo to Abu Dhabi, London, Dammam...)"
                        value={travelRoute}
                        onChange={(e) => {
                          setTravelRoute(e.target.value);
                          if (routeError) setRouteError(null);
                        }}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                      <datalist id="popular-flight-routes">
                        {popularRoutes.map((route) => (
                          <option key={route.value} value={route.value} />
                        ))}
                      </datalist>

                      {routeError && <p className="text-xs text-red-600 mt-1.5">{routeError}</p>}

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] text-slate-500 mr-1">Popular routes:</span>
                        {popularRoutes.map((route) => {
                          const isSelected = travelRoute === route.value;
                          return (
                            <button
                              key={route.value}
                              type="button"
                              onClick={() => {
                                setTravelRoute(route.value);
                                setRouteError(null);
                              }}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                                isSelected
                                  ? 'bg-[#167D65] text-white border-[#167D65]'
                                  : 'bg-[#F7F8FA] text-slate-700 border-slate-200 hover:border-[#167D65] hover:text-[#167D65]'
                              }`}
                            >
                              {route.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="flight-travel-date" className="block text-xs font-semibold text-slate-700 mb-2">
                        Preferred Travel Date *
                      </label>
                      <input
                        id="flight-travel-date"
                        type="date"
                        required
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#167D65] hover:bg-[#136652] disabled:opacity-60 text-white py-4 rounded-xl font-semibold text-base shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>{submitting ? 'Saving Inquiry...' : 'Submit Flight Ticket Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : bookingType === 'visa' ? (
          <div className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block mb-2">
                  Employment & Residence Permits
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#10243A] mb-4">
                  All Kinds of GCC Work Visas
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  Securing a job in the Gulf Cooperation Council (GCC) countries requires precise documentation and official approvals. AL Tawi Travels (Lic. No: L L NO 2465) provides expert assistance for employment visas, work permits, medical test coordination, and embassy stamping across UAE, Saudi Arabia, Qatar, Oman, Bahrain, and Kuwait.
                </p>

                <div className="space-y-3 mb-8">
                  {[
                    'UAE MOHRE Work Permits & Emirates ID processing',
                    'Saudi Arabia Qiwa Contract & Muqeem Visas',
                    'Qatar Ministry of Interior (MOI) work permits',
                    'Oman, Bahrain & Kuwait employment visa processing',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-[#167D65] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/94774142153?text=Hello%20AL%20Tawi%20Travels!%20I%20would%20like%20to%20inquire%20about%20GCC%20Work%20Visas."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-7 sm:px-8 py-3.5 rounded-xl font-semibold text-sm shadow-md inline-flex items-center justify-center gap-2 transition-all min-h-[48px]"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Inquire GCC Work Visa via WhatsApp</span>
                </a>
              </div>

              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/src/assets/images/gcc_work_visa_1797251433678.jpg"
                  alt="GCC Work Visa Services"
                  className="w-full h-60 sm:h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* GCC Countries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {GCC_WORK_VISAS.map((visa, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#10243A] mb-3">{visa.country}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{visa.description}</p>
                    <div className="space-y-2 mb-6">
                      {visa.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#167D65] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/94774142153?text=${encodeURIComponent(
                      `Hello AL Tawi Travels! I am interested in ${visa.country} Work Visa services.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition-all min-h-[44px]"
                  >
                    <Phone className="w-3.5 h-3.5 fill-current" />
                    <span>Inquire {visa.country} Visa</span>
                  </a>
                </div>
              ))}
            </div>

            {/* Visa Inquiry Form Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-10 lg:p-12 border border-slate-200 shadow-xl max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold font-serif text-[#10243A] mb-2 text-center">
                GCC Work Visa Inquiry
              </h3>
              <p className="text-slate-600 text-xs text-center mb-8">
                Share your details and target country to log your application inquiry and chat on WhatsApp.
              </p>

              {submittedWhatsappUrl ? (
                <div className="bg-[#167D65]/10 border border-[#167D65]/30 text-[#167D65] p-6 rounded-2xl text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#167D65] mx-auto" />
                  <h4 className="text-lg font-bold font-serif">Inquiry Saved Successfully!</h4>
                  <p className="text-xs text-slate-700">
                    Your GCC work visa inquiry is logged with our Kurunagala visa desk.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3 rounded-xl text-xs font-semibold shadow-md"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsappUrl(null)}
                      className="text-xs font-semibold text-slate-600 hover:text-[#10243A] px-4 py-2"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={BLUEPRINT_LIMITS.inquiry.fullName}
                        placeholder="e.g. Mohamed Rameez"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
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
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">Target GCC Country *</label>
                    <select
                      value={visaCountry}
                      onChange={(e) => setVisaCountry(e.target.value)}
                      className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                    >
                      <option value="UAE (United Arab Emirates)">UAE (United Arab Emirates)</option>
                      <option value="Saudi Arabia (KSA)">Saudi Arabia (KSA)</option>
                      <option value="Qatar">Qatar</option>
                      <option value="Oman">Oman</option>
                      <option value="Bahrain">Bahrain</option>
                      <option value="Kuwait">Kuwait</option>
                      <option value="Multiple GCC Countries">Multiple GCC Countries</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#167D65] hover:bg-[#136652] disabled:opacity-60 text-white py-4 rounded-xl font-semibold text-base shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>{submitting ? 'Saving Inquiry...' : 'Submit GCC Visa Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : bookingType === 'vacancies' ? (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-3xl font-bold font-serif text-[#10243A]">Live GCC Job Vacancies</h2>
              <p className="text-slate-600 text-sm">
                Synced live from AL Tawi Travels. Click &quot;Apply via WhatsApp&quot; to submit your CV and passport copy.
              </p>
            </div>

            {vacancies.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-500">
                No active job vacancies at the moment. Check back soon.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {vacancies.map((v) => (
                  <div
                    key={v.id}
                    className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-[#167D65]">{v.country}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-slate-500">Deadline: {v.deadline}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#10243A]">{v.title}</h3>
                      <p className="text-sm font-semibold text-[#D6AE62]">Salary: {v.salary}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{v.description}</p>
                    </div>

                    <a
                      href={`https://wa.me/94774142153?text=${encodeURIComponent(
                        `Hello AL Tawi Travels! I would like to apply for the job vacancy: "${v.title}" in ${v.country}. Please let me know the procedure.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full md:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all whitespace-nowrap shrink-0 min-h-[44px]"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>Apply via WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-3xl font-bold font-serif text-[#10243A]">Live Flight Ticket Offers & Promos</h2>
              <p className="text-slate-600 text-sm">
                Special discounted airline fares updated by AL Tawi Travels. Click to book via WhatsApp instantly.
              </p>
            </div>

            {offers.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center text-slate-500">
                No active ticket offers at the moment.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {offers.map((o) => (
                  <div
                    key={o.id}
                    className="bg-white p-5 sm:p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-bold text-[#10243A]">{o.airline}</span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <span className="text-slate-500">Valid Until: {o.validUntil}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#10243A]">{o.route}</h3>
                      <p className="text-sm font-semibold text-[#167D65]">Fare: {o.price}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{o.details}</p>
                    </div>

                    <a
                      href={`https://wa.me/94774142153?text=${encodeURIComponent(
                        `Hello AL Tawi Travels! I would like to book the flight offer: "${o.route}" (${o.airline}) for ${o.price}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full md:w-auto bg-[#25D366] hover:bg-[#20ba5a] text-white px-6 py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all whitespace-nowrap shrink-0 min-h-[44px]"
                    >
                      <Phone className="w-4 h-4 fill-current" />
                      <span>Book Offer via WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* GCC Work Visa Document Checklist & FAQ */}
        <VisaChecklistAndFaq />
      </div>
    </div>
  );
}
