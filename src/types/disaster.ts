export type TerrainType = 'pesisir' | 'dataran' | 'pegunungan';

export type HazardCategory =
  | 'gempa_tsunami'
  | 'banjir'
  | 'longsor'
  | 'cuaca_ekstrem'
  | 'karhutla';

export type WeatherConditionCode =
  | 'cerah'
  | 'cerah_berawan'
  | 'berawan'
  | 'hujan_ringan'
  | 'hujan_sedang'
  | 'hujan_lebat'
  | 'petir'
  | 'kabut';

export interface Village {
  /** Kode wilayah Kemendagri/BMKG tingkat Desa/Kelurahan (adm4), misal "17.71.03.1001" */
  adm4: string;
  name: string;
  type: 'Desa' | 'Kelurahan';
  lat: number;
  lng: number;
  elevationM: number;
  terrain: TerrainType;
  hazards: HazardCategory[];
}

export interface District {
  /** Kode wilayah tingkat Kecamatan (adm3), misal "17.71.03" */
  adm3: string;
  name: string;
  villages: Village[];
}

export interface Regency {
  /** Kode wilayah tingkat Kabupaten/Kota (adm2), misal "17.71" */
  adm2: string;
  name: string;
  shortName: string;
  capital: string;
  coastalWaveZone: string;
  districts: District[];
}

export interface WeatherForecastSlot {
  localDatetime: string;
  hourLabel: string;
  dayLabel: string;
  tempC: number;
  humidityPct: number;
  windSpeedKmh: number;
  windDirection: string;
  conditionCode: WeatherConditionCode;
  conditionLabel: string;
  precipitationMm: number;
  waveHeightM?: number;
}

export interface WeatherAlert {
  id: string;
  severity: 'siaga' | 'waspada' | 'info';
  title: string;
  summary: string;
  source: string;
  issuedAt: string;
  hazard: HazardCategory;
}

export interface WeatherBundle {
  adm4: string;
  source: 'bmkg-live' | 'cache-offline' | 'simulasi-bmkg';
  fetchedAt: string;
  current: WeatherForecastSlot;
  hourly3h: WeatherForecastSlot[];
  activeAlerts: WeatherAlert[];
}

export interface EarthquakeInfo {
  tanggal: string;
  jam: string;
  magnitude: string;
  kedalaman: string;
  wilayah: string;
  potensi: string;
  dirasakan: string;
  lintang: string;
  bujur: string;
  coordinates: [number, number];
  distanceFromBengkuluKm: number;
  source: 'bmkg-live' | 'simulasi-bmkg';
}

export type EvacuationFacilityType =
  | 'titik_kumpul'
  | 'tes'
  | 'tea'
  | 'faskes'
  | 'posko_bpbd';

export interface EvacuationPoint {
  id: string;
  name: string;
  type: EvacuationFacilityType;
  adm2: string;
  address: string;
  lat: number;
  lng: number;
  capacity?: number;
  elevationM: number;
  notes: string;
}

export interface HazardZone {
  id: string;
  name: string;
  hazard: HazardCategory;
  adm2: string;
  riskLevel: 'Tinggi' | 'Sedang';
  description: string;
  center: [number, number];
  radiusM: number;
}

export interface EmergencyContact {
  id: string;
  adm2: string | 'PROV';
  agency: string;
  category: 'BPBD' | 'SAR' | 'Kesehatan' | 'Keamanan' | 'Damkar' | 'Relawan';
  phone: string;
  whatsapp?: string;
  address: string;
  available24h: boolean;
}

export interface MitigationGuide {
  id: 'gempa_tsunami' | 'banjir' | 'longsor' | 'puting_beliung';
  title: string;
  subtitle: string;
  bengkuluContext: string;
  sebelum: string[];
  saat: string[];
  sesudah: string[];
}

export interface EmergencyBagItem {
  id: string;
  name: string;
  category: 'Dokumen' | 'Logistik' | 'Medis' | 'Peralatan';
  detail: string;
  essential: boolean;
}

export interface CitizenReport {
  id: string;
  hazardType: string;
  regencyName: string;
  districtName: string;
  villageName: string;
  adm4: string;
  lat: number | null;
  lng: number | null;
  description: string;
  reporterName: string;
  photoDataUrl?: string;
  createdAt: string;
  status: 'terkirim' | 'diverifikasi' | 'antrean_offline';
}

export type ActiveTab = 'cuaca' | 'peta' | 'mitigasi' | 'darurat' | 'lapor';
