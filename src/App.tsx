import { useCallback, useEffect, useState } from 'react';
import { DisasterMap } from './components/DisasterMap';
import { EarlyWarningBanner } from './components/EarlyWarningBanner';
import { EmergencyDirectory } from './components/EmergencyDirectory';
import { Header } from './components/Header';
import { LocationSelectorBar } from './components/LocationSelectorBar';
import { MitigationSection } from './components/MitigationSection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineBanner } from './components/OfflineBanner';
import { QuickReportForm } from './components/QuickReportForm';
import { WeatherDashboard } from './components/WeatherDashboard';
import {
  BENGKULU_REGIONS,
  DEFAULT_ADM4,
  findNearestVillage,
  resolveLocationByAdm4,
} from './data/bengkuluRegions';
import { fetchLatestEarthquake, fetchVillageWeather } from './services/bmkgService';
import { ActiveTab, EarthquakeInfo, WeatherBundle } from './types/disaster';

const SAVED_VILLAGE_KEY = 'bengkulu_tangguh_saved_adm4_v1';

export default function App() {
  const [savedAdm4, setSavedAdm4] = useState<string | null>(() => {
    try {
      return localStorage.getItem(SAVED_VILLAGE_KEY);
    } catch {
      return null;
    }
  });

  const [selectedAdm4, setSelectedAdm4] = useState<string>(() => {
    try {
      return localStorage.getItem(SAVED_VILLAGE_KEY) || DEFAULT_ADM4;
    } catch {
      return DEFAULT_ADM4;
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('cuaca');
  const [weather, setWeather] = useState<WeatherBundle | null>(null);
  const [earthquake, setEarthquake] = useState<EarthquakeInfo | null>(null);
  const [isLoadingWeather, setIsLoadingWeather] = useState<boolean>(true);
  const [isDetectingGps, setIsDetectingGps] = useState<boolean>(false);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);

  const { regency, district, village } = resolveLocationByAdm4(selectedAdm4);

  const loadForecastAndQuake = useCallback(async () => {
    setIsLoadingWeather(true);
    const quake = await fetchLatestEarthquake();
    setEarthquake(quake);
    const bundle = await fetchVillageWeather(village, regency, quake);
    setWeather(bundle);
    setIsLoadingWeather(false);
  }, [village, regency]);

  useEffect(() => {
    loadForecastAndQuake();
  }, [loadForecastAndQuake]);

  const handleSelectRegency = (adm2: string) => {
    const nextReg = BENGKULU_REGIONS.find((r) => r.adm2 === adm2);
    if (nextReg?.districts[0]?.villages[0]) {
      setSelectedAdm4(nextReg.districts[0].villages[0].adm4);
      setGpsStatus(null);
    }
  };

  const handleSelectDistrict = (adm3: string) => {
    const nextDist = regency.districts.find((d) => d.adm3 === adm3);
    if (nextDist?.villages[0]) {
      setSelectedAdm4(nextDist.villages[0].adm4);
      setGpsStatus(null);
    }
  };

  const handleSelectVillage = (adm4: string) => {
    setSelectedAdm4(adm4);
    setGpsStatus(null);
  };

  const handleToggleSaveVillage = () => {
    if (savedAdm4 === village.adm4) {
      try {
        localStorage.removeItem(SAVED_VILLAGE_KEY);
      } catch {
        // Ignore
      }
      setSavedAdm4(null);
    } else {
      try {
        localStorage.setItem(SAVED_VILLAGE_KEY, village.adm4);
      } catch {
        // Ignore
      }
      setSavedAdm4(village.adm4);
    }
  };

  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      setGpsStatus('Perangkat tidak mendukung GPS');
      return;
    }

    setIsDetectingGps(true);
    setGpsStatus('Mencari koordinat GPS...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestVillage(pos.coords.latitude, pos.coords.longitude);
        setSelectedAdm4(nearest.village.adm4);
        setGpsStatus(
          `Terdeteksi dekat ${nearest.village.type} ${nearest.village.name} (±${nearest.distanceKm} km)`
        );
        setIsDetectingGps(false);
      },
      () => {
        setGpsStatus('Izin lokasi ditolak; silakan pilih desa secara manual');
        setIsDetectingGps(false);
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  };

  const handleTabSelect = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const el = document.getElementById(`section-${tab}`);
      if (el && window.innerWidth >= 1024) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 lg:pb-10">
      <Header activeTab={activeTab} onSelectTab={handleTabSelect} />

      <OfflineBanner />

      <EarlyWarningBanner
        alerts={weather?.activeAlerts || []}
        onOpenEvacuationMap={() => handleTabSelect('peta')}
      />

      <LocationSelectorBar
        selectedRegency={regency}
        selectedDistrict={district}
        selectedVillage={village}
        savedAdm4={savedAdm4}
        gpsStatus={gpsStatus}
        isDetectingGps={isDetectingGps}
        onSelectRegency={handleSelectRegency}
        onSelectDistrict={handleSelectDistrict}
        onSelectVillage={handleSelectVillage}
        onDetectGps={handleDetectGps}
        onToggleSaveVillage={handleToggleSaveVillage}
      />

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:py-8">
        {/* Mobile shows active tab view for ultra-fast thumb navigation; Desktop displays full multi-section workspace */}
        <div id="section-cuaca" className={activeTab === 'cuaca' ? 'block' : 'hidden lg:block'}>
          <WeatherDashboard
            regency={regency}
            village={village}
            weather={weather}
            earthquake={earthquake}
            isLoading={isLoadingWeather}
            onRefresh={loadForecastAndQuake}
            onOpenMap={() => handleTabSelect('peta')}
          />
        </div>

        <div id="section-peta" className={activeTab === 'peta' ? 'block' : 'hidden lg:block'}>
          <DisasterMap regency={regency} village={village} />
        </div>

        <div id="section-mitigasi" className={activeTab === 'mitigasi' ? 'block' : 'hidden lg:block'}>
          <MitigationSection />
        </div>

        <div id="section-darurat" className={activeTab === 'darurat' ? 'block' : 'hidden lg:block'}>
          <EmergencyDirectory regency={regency} district={district} village={village} />
        </div>

        <div id="section-lapor" className={activeTab === 'lapor' ? 'block' : 'hidden lg:block'}>
          <QuickReportForm regency={regency} district={district} village={village} />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-semibold text-slate-700">
            BPBD MUKOMUKO - UNTUK SEMUA · From. Bidang Rehabilitasi dan Rekonstruksi
          </p>
          <p>
            Cakupan 9 Kabupaten &amp; 1 Kota · Referensi Data Publik BMKG &amp; Pusdalops BPBD
          </p>
        </div>
      </footer>

      <MobileBottomNav activeTab={activeTab} onSelectTab={handleTabSelect} />
    </div>
  );
}
