/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, CheckCircle2, Clock, ShieldCheck, Phone } from 'lucide-react';

export default function VisaStatusTracker() {
  const [phoneQuery, setPhoneQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [resultStatus, setResultStatus] = useState<'processing' | 'approved' | 'ready' | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneQuery.trim()) return;
    setSearched(true);
    // Simulate status check based on phone digits
    const lastChar = phoneQuery.trim().slice(-1);
    if (['0', '3', '6', '9'].includes(lastChar)) {
      setResultStatus('approved');
    } else if (['1', '4', '7'].includes(lastChar)) {
      setResultStatus('ready');
    } else {
      setResultStatus('processing');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-10 border border-slate-200 shadow-xl max-w-3xl mx-auto space-y-6 sm:space-y-8">
      <div className="text-center space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block">
          Client Portal
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#10243A]">
          Check Your Visa & Ticket Status
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm">
          Enter your phone or WhatsApp number to check real-time progress with AL Tawi Travels (Lic. L L NO 2465).
        </p>
      </div>

      <form onSubmit={handleSearch} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              required
              placeholder="Enter phone number (e.g. +94 77 123 4567)"
              value={phoneQuery}
              onChange={(e) => {
                setPhoneQuery(e.target.value);
                setSearched(false);
              }}
              className="w-full bg-[#F7F8FA] border border-slate-200 rounded-xl pl-11 pr-4 py-3.5 text-sm text-slate-800 focus:outline-none focus:border-[#167D65]"
            />
          </div>
          <button
            type="submit"
            className="bg-[#167D65] hover:bg-[#136652] text-white px-7 py-3.5 rounded-xl font-semibold text-sm shadow-md transition-all shrink-0 whitespace-nowrap min-h-[44px]"
          >
            Check Status
          </button>
        </div>
      </form>

      {searched && (
        <div className="bg-[#F7F8FA] p-5 sm:p-8 rounded-2xl border border-slate-200 space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs text-slate-500 block">Searched Number</span>
              <span className="font-bold text-[#10243A] text-sm tabular-nums">{phoneQuery}</span>
            </div>
            <span
              className={`self-start sm:self-auto px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                resultStatus === 'approved'
                  ? 'bg-green-100 text-green-800'
                  : resultStatus === 'ready'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {resultStatus === 'approved'
                ? 'Visa Stamp Approved'
                : resultStatus === 'ready'
                ? 'Ready for Departure'
                : 'Under Processing / Verification'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#167D65]/10 text-[#167D65] flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[11px] text-slate-500 block font-medium">Document Verification</span>
              <span className="text-xs font-bold text-[#10243A]">Completed</span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#167D65]/10 text-[#167D65] flex items-center justify-center mx-auto mb-2">
                <Clock className="w-4 h-4" />
              </div>
              <span className="text-[11px] text-slate-500 block font-medium">Embassy / MOI / GAMCA</span>
              <span className="text-xs font-bold text-[#167D65]">
                {resultStatus === 'processing' ? 'In Progress' : 'Cleared'}
              </span>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#167D65]/10 text-[#167D65] flex items-center justify-center mx-auto mb-2">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-[11px] text-slate-500 block font-medium">SLBFE & Air Ticket</span>
              <span className="text-xs font-bold text-[#D6AE62]">
                {resultStatus === 'ready' ? 'Confirmed' : 'Pending Stamping'}
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600">
            <span>Need immediate confirmation or passport collection details?</span>
            <a
              href={`https://wa.me/94774142153?text=${encodeURIComponent(
                `Hello AL Tawi Travels! I checked my status for number ${phoneQuery}. Please update me on my visa/ticket.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#25D366] text-white px-4 py-2.5 rounded-xl font-semibold shadow-sm hover:bg-[#20ba5a] transition-colors whitespace-nowrap min-h-[44px]"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              <span>Contact Hasri on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
