/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Briefcase,
  CheckCircle2,
  Inbox,
  Lock,
  LogIn,
  LogOut,
  MessageCircle,
  Plane,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  Unlock,
} from 'lucide-react';
import {
  BLUEPRINT_LIMITS,
  BOOTSTRAPPED_ADMIN_EMAIL,
  clipString,
  db,
  handleFirestoreError,
  OperationType,
  useFirebase,
} from '../firebase';

export interface JobVacancy {
  id: string;
  title: string;
  country: string;
  salary: string;
  description: string;
  deadline: string;
  authorUid?: string;
}

export interface TicketOffer {
  id: string;
  route: string;
  airline: string;
  price: string;
  validUntil: string;
  details: string;
  authorUid?: string;
}

export interface CustomerInquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  inquiryType: 'flight' | 'visa' | 'tour' | 'general';
  subject: string;
  travelDate: string;
  travelers: string;
  message: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAt?: { toDate?: () => Date };
}

const SAMPLE_VACANCIES = [
  {
    title: 'Construction Supervisor / Foreman',
    country: 'United Arab Emirates (UAE)',
    salary: 'AED 3,500 - 4,500 + Food & Accom.',
    description: 'Urgent requirement for reputed contracting company in Dubai. Minimum 3 years GCC experience.',
    deadline: '2027-01-30',
  },
  {
    title: 'Hospitality Waiter & Housekeeping Staff',
    country: 'Saudi Arabia (KSA)',
    salary: 'SAR 2,200 + Free Accommodation & Transport',
    description: 'Luxury hotel chain in Riyadh and Jeddah. English communication required.',
    deadline: '2027-02-15',
  },
  {
    title: 'Heavy Vehicle Drivers (LHV / Bus)',
    country: 'Qatar',
    salary: 'QAR 3,000 + Overtime & Benefits',
    description: 'Doha transport corporation. Valid GCC or Sri Lankan heavy license required.',
    deadline: '2027-02-28',
  },
];

const SAMPLE_OFFERS = [
  {
    route: 'Colombo (CMB) to Dubai (DXB)',
    airline: 'Emirates / Flydubai',
    price: 'Special Expat Fare',
    validUntil: '2027-01-15',
    details: 'Includes 40kg baggage allowance. Ideal for GCC work visa holders.',
  },
  {
    route: 'Colombo (CMB) to Riyadh (RUH)',
    airline: 'Saudia / SriLankan',
    price: 'Discounted Worker Rate',
    validUntil: '2027-01-30',
    details: 'Direct flight with hot meal and free seat selection.',
  },
];

export default function AdminView() {
  const { user, authReady, isAdmin, adminChecked, authError, signInWithGoogle, signInWithPassword, logout } = useFirebase();
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'vacancies' | 'offers' | 'inquiries'>('vacancies');

  const [vacancies, setVacancies] = useState<JobVacancy[]>([]);
  const [offers, setOffers] = useState<TicketOffer[]>([]);
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // New vacancy form state
  const [newTitle, setNewTitle] = useState('');
  const [newCountry, setNewCountry] = useState('United Arab Emirates (UAE)');
  const [newSalary, setNewSalary] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDeadline, setNewDeadline] = useState('');

  // New offer form state
  const [newRoute, setNewRoute] = useState('');
  const [newAirline, setNewAirline] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newValid, setNewValid] = useState('');
  const [newOfferDetails, setNewOfferDetails] = useState('');

  useEffect(() => {
    if (!authReady || !isAdmin) return;

    const vacQuery = query(collection(db, 'vacancies'), orderBy('createdAt', 'desc'), limit(50));
    const unsubVac = onSnapshot(
      vacQuery,
      (snap) => {
        setVacancies(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<JobVacancy, 'id'>),
          }))
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'vacancies');
      }
    );

    const offQuery = query(collection(db, 'offers'), orderBy('createdAt', 'desc'), limit(50));
    const unsubOff = onSnapshot(
      offQuery,
      (snap) => {
        setOffers(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<TicketOffer, 'id'>),
          }))
        );
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'offers');
      }
    );

    const inqQuery = query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(50));
    const unsubInq = onSnapshot(
      inqQuery,
      (snap) => {
        setInquiries(
          snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<CustomerInquiry, 'id'>),
          }))
        );
      },
      (err) => {
        if (err.message && err.message.includes('permission')) {
          console.warn('Inquiries list requires admin authentication.');
          return;
        }
        handleFirestoreError(err, OperationType.LIST, 'inquiries');
      }
    );

    return () => {
      unsubVac();
      unsubOff();
      unsubInq();
    };
  }, [authReady, isAdmin]);

  const showNotice = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const handleAddVacancy = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin || !newTitle.trim() || !newSalary.trim()) return;
    setBusyAction('add-vacancy');
    try {
      await addDoc(collection(db, 'vacancies'), {
        title: clipString(newTitle, BLUEPRINT_LIMITS.vacancy.title),
        country: clipString(newCountry, BLUEPRINT_LIMITS.vacancy.country),
        salary: clipString(newSalary, BLUEPRINT_LIMITS.vacancy.salary),
        description: clipString(newDesc, BLUEPRINT_LIMITS.vacancy.description),
        deadline: clipString(newDeadline || 'Open until filled', BLUEPRINT_LIMITS.vacancy.deadline),
        authorUid: user.uid,
        createdAt: serverTimestamp(),
      });
      setNewTitle('');
      setNewSalary('');
      setNewDesc('');
      setNewDeadline('');
      showNotice('Vacancy published to live cloud catalog.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'vacancies');
    } finally {
      setBusyAction(null);
    }
  };

  const handleAddOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin || !newRoute.trim() || !newPrice.trim()) return;
    setBusyAction('add-offer');
    try {
      await addDoc(collection(db, 'offers'), {
        route: clipString(newRoute, BLUEPRINT_LIMITS.offer.route),
        airline: clipString(newAirline || 'Major Airline', BLUEPRINT_LIMITS.offer.airline),
        price: clipString(newPrice, BLUEPRINT_LIMITS.offer.price),
        validUntil: clipString(newValid || 'Limited time', BLUEPRINT_LIMITS.offer.validUntil),
        details: clipString(newOfferDetails, BLUEPRINT_LIMITS.offer.details),
        authorUid: user.uid,
        createdAt: serverTimestamp(),
      });
      setNewRoute('');
      setNewAirline('');
      setNewPrice('');
      setNewValid('');
      setNewOfferDetails('');
      showNotice('Ticket offer published to live cloud catalog.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'offers');
    } finally {
      setBusyAction(null);
    }
  };

  const handleSeedSamples = async (target: 'vacancies' | 'offers') => {
    if (!user || !isAdmin) return;
    setBusyAction(`seed-${target}`);
    try {
      if (target === 'vacancies') {
        for (const v of SAMPLE_VACANCIES) {
          await addDoc(collection(db, 'vacancies'), {
            ...v,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
          });
        }
        showNotice('Sample GCC vacancies loaded.');
      } else {
        for (const o of SAMPLE_OFFERS) {
          await addDoc(collection(db, 'offers'), {
            ...o,
            authorUid: user.uid,
            createdAt: serverTimestamp(),
          });
        }
        showNotice('Sample flight offers loaded.');
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, target);
    } finally {
      setBusyAction(null);
    }
  };

  const deleteVacancy = async (id: string) => {
    setBusyAction(`del-vac-${id}`);
    try {
      await deleteDoc(doc(db, 'vacancies', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `vacancies/${id}`);
    } finally {
      setBusyAction(null);
    }
  };

  const deleteOffer = async (id: string) => {
    setBusyAction(`del-off-${id}`);
    try {
      await deleteDoc(doc(db, 'offers', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `offers/${id}`);
    } finally {
      setBusyAction(null);
    }
  };

  const updateInquiryStatus = async (id: string, status: 'new' | 'contacted' | 'resolved') => {
    setBusyAction(`upd-inq-${id}`);
    try {
      await updateDoc(doc(db, 'inquiries', id), {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    } finally {
      setBusyAction(null);
    }
  };

  const deleteInquiry = async (id: string) => {
    setBusyAction(`del-inq-${id}`);
    try {
      await deleteDoc(doc(db, 'inquiries', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `inquiries/${id}`);
    } finally {
      setBusyAction(null);
    }
  };

  if (!authReady || !adminChecked) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F8FA]">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#167D65] border-t-transparent animate-spin mx-auto" />
          <p className="text-xs font-medium text-slate-600">Checking admin session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#F7F8FA] px-4 py-20">
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 max-w-md w-full space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#10243A] text-white flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-6 h-6 text-[#D6AE62]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-serif text-[#10243A]">AL Tawi Admin Portal</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sign in with director password or your authorized Google account.
            </p>
          </div>

          {(authError || passwordError) && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5">
              {authError || passwordError}
            </p>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPasswordError(null);
              const success = signInWithPassword(passwordInput);
              if (!success) {
                setPasswordError('Incorrect administrator password. Please try again.');
              }
            }}
            className="space-y-4 text-left"
          >
            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Admin Password
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                placeholder="Enter password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#167D65] hover:bg-[#136652] text-white py-3.5 rounded-xl font-semibold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Login with Password</span>
            </button>
          </form>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-[11px] uppercase tracking-wider">or</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <button
            type="button"
            onClick={signInWithGoogle}
            className="w-full bg-[#10243A] hover:bg-[#167D65] text-white py-3.5 rounded-xl font-semibold text-sm shadow-md transition-colors flex items-center justify-center gap-2.5"
          >
            <LogIn className="w-4 h-4 text-[#D6AE62]" />
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#F7F8FA] px-4 py-20">
        <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 max-w-md w-full space-y-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold font-serif text-[#10243A]">Access Restricted</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Signed in as <span className="font-semibold text-[#10243A]">{user.email}</span>. This portal is restricted to authorized AL Tawi Travels administrators ({BOOTSTRAPPED_ADMIN_EMAIL}).
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full bg-slate-100 hover:bg-slate-200 text-[#10243A] py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  const newInquiryCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="min-h-screen bg-[#F7F8FA] pb-20">
      {/* Header */}
      <section className="bg-[#10243A] text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[#D6AE62] text-xs font-medium mb-2">
              <Unlock className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Cloud Sync Active · {user.email}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif">AL Tawi Admin & Inquiry Inbox</h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-xl text-xs font-medium transition-colors inline-flex items-center justify-center gap-2 min-h-[44px]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8">
        {feedbackMsg && (
          <div className="bg-[#167D65]/10 border border-[#167D65]/30 text-[#167D65] px-5 py-3 rounded-2xl text-sm font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedbackMsg}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('vacancies')}
            className={`inline-flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all min-h-[44px] ${
              activeTab === 'vacancies'
                ? 'bg-[#10243A] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-[#10243A]'
            }`}
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>GCC Job Vacancies ({vacancies.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('offers')}
            className={`inline-flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all min-h-[44px] ${
              activeTab === 'offers'
                ? 'bg-[#10243A] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-[#10243A]'
            }`}
          >
            <Plane className="w-4 h-4 shrink-0" />
            <span>Ticket Offers ({offers.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex items-center justify-center sm:justify-start gap-2 px-4 sm:px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all min-h-[44px] ${
              activeTab === 'inquiries'
                ? 'bg-[#167D65] text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-[#10243A]'
            }`}
          >
            <Inbox className="w-4 h-4 shrink-0" />
            <span>
              Customer Inquiries ({inquiries.length}
              {newInquiryCount > 0 ? ` · ${newInquiryCount} new` : ''})
            </span>
          </button>
        </div>

        {/* Tab 1: Job Vacancies Management */}
        {activeTab === 'vacancies' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#167D65]/10 text-[#167D65] flex items-center justify-center">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-serif text-[#10243A]">Post New Job Vacancy</h3>
              </div>

              <form onSubmit={handleAddVacancy} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Job Title *</label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.vacancy.title}
                    placeholder="e.g. Electrician / Plumber"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">GCC Country</label>
                  <select
                    value={newCountry}
                    onChange={(e) => setNewCountry(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  >
                    <option value="United Arab Emirates (UAE)">United Arab Emirates (UAE)</option>
                    <option value="Saudi Arabia (KSA)">Saudi Arabia (KSA)</option>
                    <option value="Qatar">Qatar</option>
                    <option value="Oman">Oman</option>
                    <option value="Bahrain">Bahrain</option>
                    <option value="Kuwait">Kuwait</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Salary & Benefits *</label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.vacancy.salary}
                    placeholder="e.g. AED 3,000 + Accom."
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Job Description</label>
                  <textarea
                    rows={3}
                    maxLength={BLUEPRINT_LIMITS.vacancy.description}
                    placeholder="Requirements, experience needed..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Deadline Date</label>
                  <input
                    type="date"
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busyAction === 'add-vacancy'}
                  className="w-full bg-[#167D65] hover:bg-[#136652] disabled:opacity-60 text-white py-3 rounded-xl font-semibold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{busyAction === 'add-vacancy' ? 'Publishing...' : 'Publish Job Vacancy'}</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold font-serif text-[#10243A]">
                  Active GCC Job Vacancies ({vacancies.length})
                </h3>
                {vacancies.length === 0 && (
                  <button
                    type="button"
                    disabled={busyAction === 'seed-vacancies'}
                    onClick={() => handleSeedSamples('vacancies')}
                    className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-[#167D65] text-[#10243A] px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#167D65]" />
                    <span>Load Sample GCC Vacancies</span>
                  </button>
                )}
              </div>

              {vacancies.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
                  No active job vacancies in cloud database yet. Use the form or load sample vacancies.
                </div>
              ) : (
                <div className="space-y-4">
                  {vacancies.map((v) => (
                    <div
                      key={v.id}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="bg-[#167D65]/10 text-[#167D65] px-2.5 py-0.5 rounded-full text-xs font-bold">
                            {v.country}
                          </span>
                          <span className="text-xs text-slate-400">Deadline: {v.deadline}</span>
                        </div>
                        <h4 className="text-lg font-bold font-serif text-[#10243A]">{v.title}</h4>
                        <p className="text-xs font-semibold text-[#D6AE62]">{v.salary}</p>
                        <p className="text-xs text-slate-600">{v.description}</p>
                      </div>

                      <button
                        type="button"
                        disabled={busyAction === `del-vac-${v.id}`}
                        onClick={() => deleteVacancy(v.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition-colors shrink-0"
                        aria-label="Delete vacancy"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Ticket Offers Management */}
        {activeTab === 'offers' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D6AE62]/20 text-[#10243A] flex items-center justify-center">
                  <Plane className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold font-serif text-[#10243A]">Post Flight Ticket Offer</h3>
              </div>

              <form onSubmit={handleAddOffer} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Flight Route *</label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.offer.route}
                    placeholder="e.g. CMB to Dubai (DXB)"
                    value={newRoute}
                    onChange={(e) => setNewRoute(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Airline</label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.offer.airline}
                    placeholder="e.g. Emirates / Qatar Airways"
                    value={newAirline}
                    onChange={(e) => setNewAirline(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Price / Fare Note *</label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.offer.price}
                    placeholder="e.g. Special Expat Fare / LKR 125,000"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Valid Until</label>
                  <input
                    type="date"
                    value={newValid}
                    onChange={(e) => setNewValid(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Offer Details</label>
                  <textarea
                    rows={2}
                    maxLength={BLUEPRINT_LIMITS.offer.details}
                    placeholder="Baggage info, promo notes..."
                    value={newOfferDetails}
                    onChange={(e) => setNewOfferDetails(e.target.value)}
                    className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={busyAction === 'add-offer'}
                  className="w-full bg-[#D6AE62] hover:bg-[#c29b52] disabled:opacity-60 text-[#10243A] py-3 rounded-xl font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{busyAction === 'add-offer' ? 'Publishing...' : 'Publish Ticket Offer'}</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-bold font-serif text-[#10243A]">
                  Active Flight Ticket Offers ({offers.length})
                </h3>
                {offers.length === 0 && (
                  <button
                    type="button"
                    disabled={busyAction === 'seed-offers'}
                    onClick={() => handleSeedSamples('offers')}
                    className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-[#167D65] text-[#10243A] px-4 py-2 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#167D65]" />
                    <span>Load Sample Ticket Offers</span>
                  </button>
                )}
              </div>

              {offers.length === 0 ? (
                <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
                  No active ticket offers in cloud database yet. Use the form or load sample offers.
                </div>
              ) : (
                <div className="space-y-4">
                  {offers.map((o) => (
                    <div
                      key={o.id}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="bg-[#D6AE62]/20 text-[#10243A] px-2.5 py-0.5 rounded-full text-xs font-bold">
                            {o.airline}
                          </span>
                          <span className="text-xs text-slate-400">Valid: {o.validUntil}</span>
                        </div>
                        <h4 className="text-lg font-bold font-serif text-[#10243A]">{o.route}</h4>
                        <p className="text-xs font-semibold text-[#167D65]">{o.price}</p>
                        <p className="text-xs text-slate-600">{o.details}</p>
                      </div>

                      <button
                        type="button"
                        disabled={busyAction === `del-off-${o.id}`}
                        onClick={() => deleteOffer(o.id)}
                        className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition-colors shrink-0"
                        aria-label="Delete offer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Customer Inquiries Inbox */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-serif text-[#10243A]">
              Customer Inquiries Inbox ({inquiries.length})
            </h3>

            {inquiries.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
                No customer inquiries submitted yet. Inquiries submitted from the Ticket Booking, GCC Visa, or Contact forms appear here automatically.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => {
                  const replyUrl =
                    'https://wa.me/' +
                    inq.phone.replace(/[^0-9]/g, '') +
                    '?text=' +
                    encodeURIComponent(
                      `Hello ${inq.fullName}, thank you for contacting AL Tawi Travels regarding "${inq.subject}".`
                    );

                  return (
                    <div
                      key={inq.id}
                      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                              inq.status === 'new'
                                ? 'bg-amber-100 text-amber-800'
                                : inq.status === 'contacted'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-[#167D65]/15 text-[#167D65]'
                            }`}
                          >
                            {inq.status}
                          </span>
                          <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase">
                            {inq.inquiryType}
                          </span>
                          {inq.travelDate && (
                            <span className="text-xs text-slate-500">Date: {inq.travelDate}</span>
                          )}
                          {inq.travelers && (
                            <span className="text-xs text-slate-500">Travelers: {inq.travelers}</span>
                          )}
                        </div>

                        <h4 className="text-lg font-bold font-serif text-[#10243A]">
                          {inq.fullName} — <span className="text-[#167D65]">{inq.subject}</span>
                        </h4>

                        <p className="text-xs text-slate-600">
                          Phone: <span className="font-semibold text-[#10243A]">{inq.phone}</span>
                          {inq.email ? (
                            <>
                              {' '}
                              · Email: <span className="font-semibold text-[#10243A]">{inq.email}</span>
                            </>
                          ) : null}
                        </p>

                        {inq.message && (
                          <p className="text-xs text-slate-700 bg-[#F7F8FA] p-3 rounded-xl border border-slate-200/70">
                            {inq.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={replyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba5a] text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>WhatsApp</span>
                        </a>

                        {inq.status !== 'contacted' && (
                          <button
                            type="button"
                            disabled={busyAction === `upd-inq-${inq.id}`}
                            onClick={() => updateInquiryStatus(inq.id, 'contacted')}
                            className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
                          >
                            Mark Contacted
                          </button>
                        )}

                        {inq.status !== 'resolved' && (
                          <button
                            type="button"
                            disabled={busyAction === `upd-inq-${inq.id}`}
                            onClick={() => updateInquiryStatus(inq.id, 'resolved')}
                            className="bg-[#167D65]/10 hover:bg-[#167D65]/20 text-[#167D65] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors"
                          >
                            Mark Resolved
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={busyAction === `del-inq-${inq.id}`}
                          onClick={() => deleteInquiry(inq.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl transition-colors"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
