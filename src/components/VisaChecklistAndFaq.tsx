/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, ClipboardCheck, HelpCircle, RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n';

const STORAGE_KEY = 'altawi_gcc_doc_checklist';

export default function VisaChecklistAndFaq() {
  const { t } = useLanguage();
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage error
    }
    return {};
  });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage error
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedIds({});
  };

  const completedCount = t.checklist.items.filter((item) => checkedIds[item.id]).length;
  const totalCount = t.checklist.items.length;
  const progressPct = Math.round((completedCount / totalCount) * 100);

  return (
    <section className="py-16 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#167D65] block">
          {t.checklist.eyebrow}
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#10243A]">
          {t.checklist.title}
        </h2>
        <p className="text-slate-600 text-sm">{t.checklist.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Document Readiness Checklist */}
        <div className="bg-[#F7F8FA] rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#167D65]/10 text-[#167D65] flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t.checklist.progressLabel}
                </p>
                <p className="text-sm font-bold text-[#10243A]">
                  {completedCount} / {totalCount} ({progressPct}%)
                </p>
              </div>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#10243A] px-3 py-1.5 rounded-lg bg-white border border-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.checklist.resetLabel}</span>
              </button>
            )}
          </div>

          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#167D65] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="space-y-3">
            {t.checklist.items.map((item) => {
              const checked = Boolean(checkedIds[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                    checked
                      ? 'bg-[#167D65]/5 border-[#167D65]/40'
                      : 'bg-white border-slate-200 hover:border-[#D6AE62]'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      checked
                        ? 'bg-[#167D65] border-[#167D65] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          checked ? 'text-[#167D65] line-through' : 'text-[#10243A]'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="text-[11px] font-semibold text-[#167D65] bg-[#167D65]/10 px-2 py-0.5 rounded-md">
                        {item.requiredFor}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#10243A]/10 text-[#10243A] flex items-center justify-center">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-[#10243A]">
                {t.checklist.faqTitle}
              </h3>
              <p className="text-xs text-slate-600">{t.checklist.faqSubtitle}</p>
            </div>
          </div>

          <div className="space-y-3">
            {t.checklist.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#F7F8FA] rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-100/70 transition-colors"
                  >
                    <span className="text-sm font-semibold text-[#10243A]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#167D65] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
