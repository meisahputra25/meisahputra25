import React from 'react';
import { Bookmark, BookmarkCheck, LocateFixed, MapPin } from 'lucide-react';
import { BENGKULU_REGIONS } from '../data/bengkuluRegions';
import { District, Regency, Village } from '../types/disaster';

interface LocationSelectorBarProps {
  selectedRegency: Regency;
  selectedDistrict: District;
  selectedVillage: Village;
  savedAdm4: string | null;
  gpsStatus: string | null;
  isDetectingGps: boolean;
  onSelectRegency: (adm2: string) => void;
  onSelectDistrict: (adm3: string) => void;
  onSelectVillage: (adm4: string) => void;
  onDetectGps: () => void;
  onToggleSaveVillage: () => void;
}

export const LocationSelectorBar: React.FC<LocationSelectorBarProps> = ({
  selectedRegency,
  selectedDistrict,
  selectedVillage,
  savedAdm4,
  gpsStatus,
  isDetectingGps,
  onSelectRegency,
  onSelectDistrict,
  onSelectVillage,
  onDetectGps,
  onToggleSaveVillage,
}) => {
  const isSaved = savedAdm4 === selectedVillage.adm4;

  return (
    <section
      aria-label="Pemilihan Lokasi Wilayah Bengkulu"
      className="border-b border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          {/* Cascading 4-level selector: Provinsi -> Kab/Kota -> Kecamatan -> Desa/Kelurahan */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-1 lg:items-end lg:gap-3">
            <div className="lg:w-44">
              <span className="block text-xs font-semibold text-slate-500">
                Tingkat 1 · Provinsi
              </span>
              <div className="mt-1 flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                <MapPin className="h-4 w-4 shrink-0 text-orange-500" aria-hidden="true" />
                <span className="truncate">Prov. Bengkulu (17)</span>
              </div>
            </div>

            <div className="lg:flex-1">
              <label htmlFor="select-regency" className="block text-xs font-semibold text-slate-600">
                Tingkat 2 · Kab / Kota (10)
              </label>
              <select
                id="select-regency"
                value={selectedRegency.adm2}
                onChange={(e) => onSelectRegency(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              >
                {BENGKULU_REGIONS.map((reg) => (
                  <option key={reg.adm2} value={reg.adm2}>
                    {reg.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:flex-1">
              <label htmlFor="select-district" className="block text-xs font-semibold text-slate-600">
                Tingkat 3 · Kecamatan ({selectedRegency.districts.length})
              </label>
              <select
                id="select-district"
                value={selectedDistrict.adm3}
                onChange={(e) => onSelectDistrict(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              >
                {selectedRegency.districts.map((dist) => (
                  <option key={dist.adm3} value={dist.adm3}>
                    Kec. {dist.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:flex-1">
              <label htmlFor="select-village" className="block text-xs font-semibold text-slate-600">
                Tingkat 4 · Desa / Kelurahan
              </label>
              <select
                id="select-village"
                value={selectedVillage.adm4}
                onChange={(e) => onSelectVillage(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              >
                {selectedDistrict.villages.map((vil) => (
                  <option key={vil.adm4} value={vil.adm4}>
                    {vil.type} {vil.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action buttons: GPS Detect + Simpan Desa Saya */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onDetectGps}
              disabled={isDetectingGps}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 disabled:opacity-60 sm:flex-initial whitespace-nowrap shrink-0"
            >
              <LocateFixed className="h-4 w-4 text-orange-600" aria-hidden="true" />
              <span>{isDetectingGps ? 'Mendeteksi...' : 'Deteksi GPS'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSaveVillage}
              className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition sm:flex-initial whitespace-nowrap shrink-0 ${
                isSaved
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Desa Saya Tersimpan</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" aria-hidden="true" />
                  <span>Simpan Desa Saya</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clean unboxed metadata line */}
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span className="font-medium text-slate-700">
            {selectedVillage.type} {selectedVillage.name}, Kec. {selectedDistrict.name}, {selectedRegency.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Kode BMKG <span className="font-mono font-semibold text-slate-800 tabular-nums">{selectedVillage.adm4}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Elevasi <span className="font-mono tabular-nums">{selectedVillage.elevationM} mdpl</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="capitalize">Topografi {selectedVillage.terrain}</span>
          {gpsStatus && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-orange-700">{gpsStatus}</span>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
