import React, { useState } from 'react';
import { AlertTriangle, ChevronRight, ShieldAlert, X } from 'lucide-react';
import { WeatherAlert } from '../types/disaster';

interface EarlyWarningBannerProps {
  alerts: WeatherAlert[];
  onOpenEvacuationMap: () => void;
}

export const EarlyWarningBanner: React.FC<EarlyWarningBannerProps> = ({
  alerts,
  onOpenEvacuationMap,
}) => {
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const visibleAlerts = alerts.filter((a) => !dismissedIds.includes(a.id));
  if (visibleAlerts.length === 0) return null;

  const topAlert = visibleAlerts[0];
  const isSiaga = topAlert.severity === 'siaga';

  return (
    <div
      role="alert"
      className={`border-b ${
        isSiaga
          ? 'border-red-800 bg-red-700 text-white'
          : 'border-amber-600 bg-amber-500 text-slate-950'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3">
          {isSiaga ? (
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-white" aria-hidden="true" />
          ) : (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-slate-950" aria-hidden="true" />
          )}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-bold tracking-wide">
              <span>{isSiaga ? 'STATUS SIAGA' : 'STATUS WASPADA'}</span>
              <span aria-hidden="true">·</span>
              <span>{topAlert.source}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{topAlert.issuedAt}</span>
            </div>
            <p className="mt-0.5 text-sm font-bold leading-snug">{topAlert.title}</p>
            <p
              className={`mt-0.5 text-xs leading-relaxed ${
                isSiaga ? 'text-red-50' : 'text-slate-900'
              }`}
            >
              {topAlert.summary}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <button
            type="button"
            onClick={onOpenEvacuationMap}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition whitespace-nowrap shrink-0 ${
              isSiaga
                ? 'bg-white text-red-800 hover:bg-red-50'
                : 'bg-slate-950 text-white hover:bg-slate-800'
            }`}
          >
            <span>Titik Evakuasi</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDismissedIds((prev) => [...prev, topAlert.id])}
            aria-label="Tutup peringatan dini"
            className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg transition ${
              isSiaga ? 'text-red-100 hover:bg-red-600' : 'text-slate-900 hover:bg-amber-400'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
