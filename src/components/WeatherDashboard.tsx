import React from 'react';
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  Navigation,
  RefreshCw,
  Sun,
  Waves,
  Wind,
} from 'lucide-react';
import {
  EarthquakeInfo,
  Regency,
  Village,
  WeatherBundle,
  WeatherConditionCode,
} from '../types/disaster';

interface WeatherDashboardProps {
  regency: Regency;
  village: Village;
  weather: WeatherBundle | null;
  earthquake: EarthquakeInfo | null;
  isLoading: boolean;
  onRefresh: () => void;
  onOpenMap: () => void;
}

function WeatherConditionIcon({
  code,
  className = 'h-8 w-8',
}: {
  code: WeatherConditionCode;
  className?: string;
}) {
  switch (code) {
    case 'cerah':
      return <Sun className={`${className} text-amber-500`} aria-hidden="true" />;
    case 'cerah_berawan':
      return <CloudSun className={`${className} text-orange-500`} aria-hidden="true" />;
    case 'berawan':
      return <Cloud className={`${className} text-slate-500`} aria-hidden="true" />;
    case 'hujan_ringan':
    case 'hujan_sedang':
    case 'hujan_lebat':
      return <CloudRain className={`${className} text-sky-600`} aria-hidden="true" />;
    case 'petir':
      return <CloudLightning className={`${className} text-amber-600`} aria-hidden="true" />;
    case 'kabut':
      return <CloudFog className={`${className} text-slate-400`} aria-hidden="true" />;
  }
}

const HAZARD_LABELS: Record<string, string> = {
  gempa_tsunami: 'Gempa & Tsunami',
  banjir: 'Banjir / Genangan',
  longsor: 'Tanah Longsor',
  cuaca_ekstrem: 'Angin & Gelombang',
  karhutla: 'Karhutla / Lahan Gambut',
};

export const WeatherDashboard: React.FC<WeatherDashboardProps> = ({
  regency,
  village,
  weather,
  earthquake,
  isLoading,
  onRefresh,
  onOpenMap,
}) => {
  if (isLoading && !weather) {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" aria-busy="true">
        <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-8" />
        <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-4" />
      </div>
    );
  }

  const current = weather?.current;
  const sourceLabel =
    weather?.source === 'bmkg-live'
      ? 'Data Langsung API BMKG'
      : weather?.source === 'cache-offline'
        ? 'Data Cache Offline Terakhir'
        : 'Simulasi Wilayah BMKG (Siap Offline)';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Main Current Weather + 3-Hourly Forecast Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-orange-600">
                  Prakiraan Cuaca Tingkat Desa · {sourceLabel}
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
                  {village.type} {village.name}
                </h1>
                <p className="mt-1 text-xs text-slate-500">
                  {regency.name} · Kode Wilayah <span className="font-mono font-semibold text-slate-700">{village.adm4}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={onRefresh}
                disabled={isLoading}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>Perbarui</span>
              </button>
            </div>

            {current && (
              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                {/* Temperature & Condition */}
                <div className="flex items-center gap-4 sm:col-span-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-100">
                    <WeatherConditionIcon code={current.conditionCode} className="h-10 w-10" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-4xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-5xl">
                        {current.tempC}
                      </span>
                      <span className="text-xl font-bold text-slate-500">°C</span>
                    </div>
                    <p className="mt-0.5 text-sm font-bold text-slate-800">{current.conditionLabel}</p>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {current.dayLabel} · {current.hourLabel}
                    </p>
                  </div>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 sm:col-span-7 sm:grid-cols-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Droplets className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                      <span>Kelembapan</span>
                    </div>
                    <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {current.humidityPct}%
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Wind className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
                      <span>Angin</span>
                    </div>
                    <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {current.windSpeedKmh} <span className="text-xs font-medium text-slate-500">km/j</span>
                    </p>
                    <p className="text-[11px] text-slate-500">{current.windDirection}</p>
                  </div>

                  <div className="col-span-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:col-span-1">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      {current.waveHeightM !== undefined ? (
                        <>
                          <Waves className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                          <span>Gelombang</span>
                        </>
                      ) : (
                        <>
                          <Compass className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                          <span>Curah Hujan</span>
                        </>
                      )}
                    </div>
                    <p className="mt-1 font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {current.waveHeightM !== undefined
                        ? `${current.waveHeightM} m`
                        : `${current.precipitationMm} mm`}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {current.waveHeightM !== undefined ? 'Pesisir barat' : 'Intensitas / 3 jam'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 3-Hourly Forecast Strip */}
          {weather && (
            <div className="mt-6 border-t border-slate-100 pt-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-slate-700">
                  Prakiraan Per 3 Jam Ke Depan
                </h2>
                <span className="text-xs text-slate-500">Geser ke samping</span>
              </div>

              <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                {weather.hourly3h.map((slot, index) => (
                  <div
                    key={`${slot.localDatetime}-${index}`}
                    className={`min-w-[106px] shrink-0 rounded-xl border p-3 transition ${
                      index === 0
                        ? 'border-orange-300 bg-orange-50/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <p className="text-[11px] font-medium text-slate-500">{slot.dayLabel}</p>
                    <p className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                      {slot.hourLabel.replace(' WIB', '')}
                    </p>
                    <div className="my-2 flex items-center justify-between">
                      <WeatherConditionIcon code={slot.conditionCode} className="h-6 w-6" />
                      <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                        {slot.tempC}°
                      </span>
                    </div>
                    <p className="truncate text-[11px] font-semibold text-slate-700" title={slot.conditionLabel}>
                      {slot.conditionLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                      {slot.windSpeedKmh} km/j · {slot.humidityPct}%
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Side Column: Latest BMKG Earthquake + Village Hazard Profile */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-4">
          {/* Earthquake Card */}
          <div className="flex flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-5 text-white">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-orange-400">
                  Gempa Bumi Terkini BMKG
                </span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {earthquake?.source === 'bmkg-live' ? 'TEWS Live' : 'TEWS Regional'}
                </span>
              </div>

              {earthquake ? (
                <>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="font-mono text-4xl font-extrabold text-white tabular-nums">
                      M{earthquake.magnitude}
                    </span>
                    <span className="text-xs font-medium text-slate-300">
                      Kedalaman <span className="font-mono font-semibold text-white">{earthquake.kedalaman}</span>
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold leading-snug text-slate-100">
                    {earthquake.wilayah}
                  </p>
                  <p className="mt-1 text-xs text-slate-400 tabular-nums">
                    {earthquake.tanggal} · {earthquake.jam} · {earthquake.lintang}, {earthquake.bujur}
                  </p>

                  <div className="mt-4 rounded-xl border border-slate-700/80 bg-slate-800/70 p-3">
                    <p className="text-xs font-bold text-orange-300">{earthquake.potensi}</p>
                    {earthquake.dirasakan && earthquake.dirasakan !== '-' && (
                      <p className="mt-1 text-xs text-slate-300">
                        Dirasakan: {earthquake.dirasakan}
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm text-slate-300">Memuat data gempa BMKG...</p>
              )}
            </div>

            <div className="mt-4 border-t border-slate-800 pt-3">
              <p className="text-xs text-slate-400">
                Potensi dominan di {village.type} {village.name}:
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-100">
                {village.hazards.map((h) => HAZARD_LABELS[h] || h).join(' · ')}
              </p>
              <button
                type="button"
                onClick={onOpenMap}
                className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white transition hover:bg-orange-600"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Buka Peta Risiko &amp; Evakuasi</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
