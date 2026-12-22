/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DollarSign, ArrowRightLeft, RefreshCw } from 'lucide-react';

const EXCHANGE_RATES_TO_LKR: Record<string, number> = {
  USD: 305.50,
  AED: 83.20,
  SAR: 81.45,
  QAR: 83.85,
  OMR: 793.00,
  BHD: 810.00,
  KWD: 995.00,
  EUR: 330.00,
  GBP: 395.00,
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState<number>(100);
  const [currency, setCurrency] = useState<string>('USD');

  const rate = EXCHANGE_RATES_TO_LKR[currency] || 305.50;
  const convertedLkr = Math.round((amount * rate) * 100) / 100;

  return (
    <div className="bg-gradient-to-br from-[#10243A] to-[#164269] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#D6AE62]/40 relative overflow-hidden">
      <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
        <DollarSign className="w-64 h-64 text-[#D6AE62]" />
      </div>

      <div className="relative z-10 space-y-5 sm:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#D6AE62]/20 text-[#D6AE62] flex items-center justify-center shrink-0">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#D6AE62] font-semibold block">
                Exchange Rates
              </span>
              <h3 className="text-lg sm:text-xl font-bold font-serif">GCC & International Currency Converter</h3>
            </div>
          </div>
          <span className="text-xs text-slate-300 flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap">
            <RefreshCw className="w-3.5 h-3.5 text-[#D6AE62]" />
            <span>Reference Rates</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#D6AE62] mb-1.5">Amount</label>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(Math.max(1, parseFloat(e.target.value) || 0))}
              className="w-full bg-[#10243A] border border-white/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D6AE62] tabular-nums"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#D6AE62] mb-1.5">Source Currency</label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-[#10243A] border border-white/20 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D6AE62]"
            >
              <option value="USD">USD — US Dollar ($)</option>
              <option value="AED">AED — UAE Dirham</option>
              <option value="SAR">SAR — Saudi Riyal</option>
              <option value="QAR">QAR — Qatar Riyal (HAYA)</option>
              <option value="OMR">OMR — Oman Rial</option>
              <option value="BHD">BHD — Bahraini Dinar</option>
              <option value="KWD">KWD — Kuwaiti Dinar</option>
              <option value="EUR">EUR — Euro (€)</option>
              <option value="GBP">GBP — British Pound (£)</option>
            </select>
          </div>
        </div>

        <div className="bg-white/10 p-4 sm:p-5 rounded-2xl border border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 backdrop-blur-md">
          <div>
            <p className="text-xs text-slate-300">Converted Value in Sri Lankan Rupees (LKR):</p>
            <p className="text-2xl sm:text-3xl font-bold font-serif text-[#D6AE62] mt-0.5 tabular-nums">
              LKR {convertedLkr.toLocaleString()}
            </p>
          </div>
          <div className="text-left sm:text-right text-xs text-slate-300">
            <span className="tabular-nums">1 {currency} = LKR {rate.toFixed(2)}</span>
            <p className="text-[11px] text-[#D6AE62] font-semibold mt-0.5">AL Tawi Travel Desk Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
}
