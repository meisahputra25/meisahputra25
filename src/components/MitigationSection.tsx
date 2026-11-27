import React, { useEffect, useState } from 'react';
import { Backpack, CheckSquare, RotateCcw, Square } from 'lucide-react';
import { EMERGENCY_BAG_ITEMS, MITIGATION_GUIDES } from '../data/disasterData';
import { MitigationGuide } from '../types/disaster';

const BAG_STORAGE_KEY = 'bengkulu_tangguh_bag_checked_v1';

type PhaseKey = 'sebelum' | 'saat' | 'sesudah';

const PHASE_LABELS: Array<{ key: PhaseKey; label: string }> = [
  { key: 'sebelum', label: 'Sebelum Bencana' },
  { key: 'saat', label: 'Saat Terjadi' },
  { key: 'sesudah', label: 'Sesudah Bencana' },
];

export const MitigationSection: React.FC = () => {
  const [selectedGuideId, setSelectedGuideId] = useState<MitigationGuide['id']>('gempa_tsunami');
  const [selectedPhase, setSelectedPhase] = useState<PhaseKey>('saat');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['bag-doc-1', 'bag-tool-1'];
    } catch {
      return ['bag-doc-1', 'bag-tool-1'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage error
    }
  }, [checkedIds]);

  const activeGuide =
    MITIGATION_GUIDES.find((g) => g.id === selectedGuideId) || MITIGATION_GUIDES[0];

  const toggleBagItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetChecklist = () => setCheckedIds([]);

  const completionPct = Math.round((checkedIds.length / EMERGENCY_BAG_ITEMS.length) * 100);

  return (
    <section aria-labelledby="mitigation-section-title" className="space-y-5">
      <div>
        <h2 id="mitigation-section-title" className="text-xl font-extrabold tracking-tight text-slate-900">
          Panduan Mitigasi &amp; Tas Siaga Bencana
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Langkah penyelamatan ringkas sebelum, saat, dan sesudah bencana (tersimpan penuh untuk akses offline).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 7 columns: Interactive Mitigation Guides */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          {/* Disaster type segmented tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1.5" role="tablist" aria-label="Jenis Bencana">
            {MITIGATION_GUIDES.map((guide) => {
              const active = guide.id === selectedGuideId;
              return (
                <button
                  key={guide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGuideId(guide.id)}
                  className={`min-h-[40px] flex-1 rounded-lg px-3 py-2 text-xs font-bold transition whitespace-nowrap ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {guide.title}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <h3 className="text-lg font-extrabold text-slate-900">{activeGuide.title}</h3>
            <p className="text-xs font-semibold text-orange-600">{activeGuide.subtitle}</p>
            <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
              {activeGuide.bengkuluContext}
            </p>
          </div>

          {/* Phase selector */}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {PHASE_LABELS.map((phase) => {
              const active = selectedPhase === phase.key;
              return (
                <button
                  key={phase.key}
                  type="button"
                  onClick={() => setSelectedPhase(phase.key)}
                  className={`min-h-[42px] rounded-lg border px-2 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>

          {/* Actionable steps list */}
          <ol className="mt-5 divide-y divide-slate-100">
            {activeGuide[selectedPhase].map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 py-3.5 first:pt-1 last:pb-0">
                <span className="mt-0.5 font-mono text-xs font-bold text-orange-600 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <p className="text-sm leading-relaxed text-slate-800">{step}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Right 5 columns: Interactive Tas Siaga Bencana Checklist */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Backpack className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Checklist Tas Siaga Bencana
                  </h3>
                  <p className="text-xs text-slate-500">
                    Siapkan di dekat pintu keluar rumah
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetChecklist}
                title="Reset centang"
                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600">Kesiapan Keluarga</span>
                <span className="font-mono text-orange-600 tabular-nums">
                  {checkedIds.length}/{EMERGENCY_BAG_ITEMS.length} item ({completionPct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-orange-500 transition-all duration-200"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            {/* Interactive Checklist Rows */}
            <div className="mt-4 divide-y divide-slate-100">
              {EMERGENCY_BAG_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleBagItem(item.id)}
                    aria-pressed={isChecked}
                    className="flex min-h-[48px] w-full items-start gap-3 py-3 text-left transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-orange-500"
                  >
                    <span className="mt-0.5 shrink-0 text-orange-600">
                      {isChecked ? (
                        <CheckSquare className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-400" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-sm font-bold ${
                            isChecked ? 'text-slate-400 line-through' : 'text-slate-900'
                          }`}
                        >
                          {item.name}
                        </span>
                        <span className="shrink-0 text-[11px] font-medium text-slate-500">
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
