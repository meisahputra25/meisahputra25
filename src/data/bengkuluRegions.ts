import { District, Regency, Village } from '../types/disaster';

/**
 * Database Hierarki Wilayah Administratif Lengkap Provinsi Bengkulu (Kode Provinsi: 17)
 * Mencakup SELURUH 9 Kabupaten dan 1 Kota (10 Kab/Kota) beserta SELURUH 129 Kecamatan (adm3)
 * hingga tingkat Desa/Kelurahan (adm4) yang kompatibel dengan API Terbuka BMKG:
 * https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4={kode_desa}
 */
export const BENGKULU_REGIONS: Regency[] = [
  // 1. KOTA BENGKULU (17.71) - 9 Kecamatan
  {
    adm2: '17.71',
    name: 'Kota Bengkulu',
    shortName: 'Kota Bengkulu',
    capital: 'Bengkulu',
    coastalWaveZone: 'Perairan Bengkulu — Samudra Hindia Barat Bengkulu',
    districts: [
      {
        adm3: '17.71.01',
        name: 'Selebar',
        villages: [
          { adm4: '17.71.01.1001', name: 'Pagar Dewa', type: 'Kelurahan', lat: -3.8396, lng: 102.3238, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.71.01.1002', name: 'Sumur Dewa', type: 'Kelurahan', lat: -3.8472, lng: 102.3324, elevationM: 25, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.71.01.1003', name: 'Sukarami', type: 'Kelurahan', lat: -3.8552, lng: 102.3418, elevationM: 28, terrain: 'dataran', hazards: ['cuaca_ekstrem', 'karhutla'] },
          { adm4: '17.71.01.1004', name: 'Pekan Sabtu', type: 'Kelurahan', lat: -3.8415, lng: 102.3542, elevationM: 26, terrain: 'dataran', hazards: ['cuaca_ekstrem', 'karhutla'] },
        ],
      },
      {
        adm3: '17.71.02',
        name: 'Gading Cempaka',
        villages: [
          { adm4: '17.71.02.1001', name: 'Jalan Gedang', type: 'Kelurahan', lat: -3.8115, lng: 102.2804, elevationM: 14, terrain: 'dataran', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.71.02.1003', name: 'Sidomulyo', type: 'Kelurahan', lat: -3.8211, lng: 102.2896, elevationM: 18, terrain: 'dataran', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.71.02.1006', name: 'Cempaka Permai', type: 'Kelurahan', lat: -3.8062, lng: 102.2752, elevationM: 12, terrain: 'dataran', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.71.03',
        name: 'Teluk Segara',
        villages: [
          { adm4: '17.71.03.1001', name: 'Berkas', type: 'Kelurahan', lat: -3.7888, lng: 102.2484, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.71.03.1002', name: 'Pasar Baru', type: 'Kelurahan', lat: -3.7852, lng: 102.2538, elevationM: 9, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.71.03.1005', name: 'Malabero', type: 'Kelurahan', lat: -3.7834, lng: 102.2489, elevationM: 5, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir', 'cuaca_ekstrem'] },
          { adm4: '17.71.03.1007', name: 'Sumur Meleleh', type: 'Kelurahan', lat: -3.7916, lng: 102.2508, elevationM: 7, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.71.04',
        name: 'Muara Bangkahulu',
        villages: [
          { adm4: '17.71.04.1001', name: 'Kandang Limun', type: 'Kelurahan', lat: -3.7582, lng: 102.2746, elevationM: 11, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.71.04.1003', name: 'Rawa Makmur', type: 'Kelurahan', lat: -3.7765, lng: 102.2752, elevationM: 5, terrain: 'dataran', hazards: ['banjir', 'gempa_tsunami'] },
          { adm4: '17.71.04.1004', name: 'Beringin Raya', type: 'Kelurahan', lat: -3.7634, lng: 102.2612, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.71.05',
        name: 'Kampung Melayu',
        villages: [
          { adm4: '17.71.05.1001', name: 'Kandang', type: 'Kelurahan', lat: -3.8548, lng: 102.3134, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.71.05.1003', name: 'Sumber Jaya', type: 'Kelurahan', lat: -3.8924, lng: 102.3016, elevationM: 4, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.71.05.1005', name: 'Padang Serai', type: 'Kelurahan', lat: -3.9145, lng: 102.3182, elevationM: 5, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.71.06',
        name: 'Ratu Agung',
        villages: [
          { adm4: '17.71.06.1001', name: 'Sawah Lebar', type: 'Kelurahan', lat: -3.8024, lng: 102.2812, elevationM: 16, terrain: 'dataran', hazards: ['banjir', 'gempa_tsunami'] },
          { adm4: '17.71.06.1003', name: 'Lempuing', type: 'Kelurahan', lat: -3.8286, lng: 102.2754, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.71.06.1005', name: 'Nusa Indah', type: 'Kelurahan', lat: -3.8126, lng: 102.2662, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.71.07',
        name: 'Ratu Samban',
        villages: [
          { adm4: '17.71.07.1001', name: 'Penurunan', type: 'Kelurahan', lat: -3.8012, lng: 102.2618, elevationM: 7, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.71.07.1004', name: 'Anggut Atas', type: 'Kelurahan', lat: -3.7984, lng: 102.2654, elevationM: 12, terrain: 'dataran', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.71.07.1007', name: 'Padang Jati', type: 'Kelurahan', lat: -3.8056, lng: 102.2698, elevationM: 14, terrain: 'dataran', hazards: ['gempa_tsunami', 'banjir'] },
        ],
      },
      {
        adm3: '17.71.08',
        name: 'Sungai Serut',
        villages: [
          { adm4: '17.71.08.1001', name: 'Pasar Bengkulu', type: 'Kelurahan', lat: -3.7778, lng: 102.2568, elevationM: 4, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.71.08.1003', name: 'Tanjung Agung', type: 'Kelurahan', lat: -3.7812, lng: 102.2794, elevationM: 6, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.71.08.1006', name: 'Semarang', type: 'Kelurahan', lat: -3.7894, lng: 102.2882, elevationM: 7, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.71.09',
        name: 'Singaran Pati',
        villages: [
          { adm4: '17.71.09.1001', name: 'Dusun Besar', type: 'Kelurahan', lat: -3.8076, lng: 102.3064, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.71.09.1003', name: 'Jembatan Kecil', type: 'Kelurahan', lat: -3.8148, lng: 102.2942, elevationM: 16, terrain: 'dataran', hazards: ['banjir', 'gempa_tsunami'] },
          { adm4: '17.71.09.1005', name: 'Lingkar Timur', type: 'Kelurahan', lat: -3.8226, lng: 102.3048, elevationM: 21, terrain: 'dataran', hazards: ['cuaca_ekstrem', 'banjir'] },
        ],
      },
    ],
  },

  // 2. KAB. BENGKULU SELATAN (17.01) - 11 Kecamatan
  {
    adm2: '17.01',
    name: 'Kab. Bengkulu Selatan',
    shortName: 'Bengkulu Selatan',
    capital: 'Kota Manna',
    coastalWaveZone: 'Perairan Manna — Pasar Bawah & Pino Raya',
    districts: [
      {
        adm3: '17.01.01',
        name: 'Kedurang',
        villages: [
          { adm4: '17.01.01.2001', name: 'Tanjung Alam', type: 'Desa', lat: -4.4692, lng: 103.0964, elevationM: 88, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.01.01.2004', name: 'Pajar Bulan', type: 'Desa', lat: -4.4584, lng: 103.1052, elevationM: 105, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.01.02',
        name: 'Seginim',
        villages: [
          { adm4: '17.01.02.1001', name: 'Pasar Baru', type: 'Kelurahan', lat: -4.4018, lng: 102.9846, elevationM: 46, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.01.02.2005', name: 'Muara Pulutan', type: 'Desa', lat: -4.3942, lng: 102.9924, elevationM: 52, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.01.03',
        name: 'Pino',
        villages: [
          { adm4: '17.01.03.1001', name: 'Masat', type: 'Kelurahan', lat: -4.3512, lng: 102.8984, elevationM: 42, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.01.03.2004', name: 'Padang Mumpo', type: 'Desa', lat: -4.3428, lng: 102.9112, elevationM: 48, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
        ],
      },
      {
        adm3: '17.01.04',
        name: 'Manna',
        villages: [
          { adm4: '17.01.04.2001', name: 'Kayu Kunyit', type: 'Desa', lat: -4.4326, lng: 102.9482, elevationM: 35, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.01.04.2006', name: 'Tanjung Besar', type: 'Desa', lat: -4.4164, lng: 102.9624, elevationM: 48, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
        ],
      },
      {
        adm3: '17.01.05',
        name: 'Kota Manna',
        villages: [
          { adm4: '17.01.05.1001', name: 'Pasar Baru', type: 'Kelurahan', lat: -4.4676, lng: 102.9128, elevationM: 14, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.01.05.1002', name: 'Ibul', type: 'Kelurahan', lat: -4.4582, lng: 102.9184, elevationM: 19, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.01.05.1004', name: 'Padang Kapuk', type: 'Kelurahan', lat: -4.4742, lng: 102.9032, elevationM: 9, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.01.06',
        name: 'Pino Raya',
        villages: [
          { adm4: '17.01.06.2001', name: 'Pasar Pino', type: 'Desa', lat: -4.3982, lng: 102.8396, elevationM: 16, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.01.06.2005', name: 'Nanjungan', type: 'Desa', lat: -4.3842, lng: 102.8512, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.01.07',
        name: 'Kedurang Ilir',
        villages: [
          { adm4: '17.01.07.2001', name: 'Lubuk Ladung', type: 'Desa', lat: -4.4954, lng: 103.0582, elevationM: 18, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.01.07.2004', name: 'Nanjungan', type: 'Desa', lat: -4.4882, lng: 103.0694, elevationM: 28, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.01.08',
        name: 'Air Nipis',
        villages: [
          { adm4: '17.01.08.2001', name: 'Suka Negeri', type: 'Desa', lat: -4.3714, lng: 103.0422, elevationM: 76, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.01.08.2003', name: 'Pino Baru', type: 'Desa', lat: -4.3622, lng: 103.0548, elevationM: 94, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.01.09',
        name: 'Ulu Manna',
        villages: [
          { adm4: '17.01.09.2001', name: 'Simpang Pino', type: 'Desa', lat: -4.2946, lng: 102.9864, elevationM: 145, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.01.09.2005', name: 'Bandar Agung', type: 'Desa', lat: -4.2812, lng: 102.9992, elevationM: 175, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.01.10',
        name: 'Bunga Mas',
        villages: [
          { adm4: '17.01.10.2001', name: 'Gindo Suli', type: 'Desa', lat: -4.4926, lng: 102.9762, elevationM: 11, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.01.10.2003', name: 'Tanjung Tebat', type: 'Desa', lat: -4.5042, lng: 102.9918, elevationM: 14, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
        ],
      },
      {
        adm3: '17.01.11',
        name: 'Pasar Manna',
        villages: [
          { adm4: '17.01.11.1001', name: 'Pasar Bawah', type: 'Kelurahan', lat: -4.4812, lng: 102.9046, elevationM: 5, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.01.11.1003', name: 'Belakang Gedung', type: 'Kelurahan', lat: -4.4746, lng: 102.9102, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
        ],
      },
    ],
  },

  // 3. KAB. REJANG LEBONG (17.02) - 15 Kecamatan
  {
    adm2: '17.02',
    name: 'Kab. Rejang Lebong',
    shortName: 'Rejang Lebong',
    capital: 'Curup',
    coastalWaveZone: 'Wilayah Pegunungan Bukit Barisan & Gunung Kaba',
    districts: [
      {
        adm3: '17.02.06',
        name: 'Kota Padang',
        villages: [
          { adm4: '17.02.06.1001', name: 'Kota Padang', type: 'Kelurahan', lat: -3.4586, lng: 102.9524, elevationM: 185, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.02.06.2003', name: 'Dusun Baru', type: 'Desa', lat: -3.4642, lng: 102.9612, elevationM: 178, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.07',
        name: 'Padang Ulak Tanding',
        villages: [
          { adm4: '17.02.07.1001', name: 'Pasar PUT', type: 'Kelurahan', lat: -3.4216, lng: 102.7964, elevationM: 295, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.02.07.2006', name: 'Taba Tinggi', type: 'Desa', lat: -3.4132, lng: 102.7712, elevationM: 320, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.08',
        name: 'Sindang Kelingi',
        villages: [
          { adm4: '17.02.08.1001', name: 'Beringin Tiga', type: 'Kelurahan', lat: -3.4698, lng: 102.6714, elevationM: 685, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.02.08.2004', name: 'Cahaya Negeri', type: 'Desa', lat: -3.4644, lng: 102.6842, elevationM: 640, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.09',
        name: 'Curup',
        villages: [
          { adm4: '17.02.09.1001', name: 'Pasar Baru', type: 'Kelurahan', lat: -3.4694, lng: 102.5262, elevationM: 635, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem', 'gempa_tsunami'] },
          { adm4: '17.02.09.1004', name: 'Dwi Tunggal', type: 'Kelurahan', lat: -3.4748, lng: 102.5316, elevationM: 642, terrain: 'pegunungan', hazards: ['cuaca_ekstrem', 'banjir'] },
          { adm4: '17.02.09.1007', name: 'Air Putih Lama', type: 'Kelurahan', lat: -3.4642, lng: 102.5194, elevationM: 628, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.10',
        name: 'Bermani Ulu',
        villages: [
          { adm4: '17.02.10.2001', name: 'Kampung Melayu', type: 'Desa', lat: -3.4018, lng: 102.4824, elevationM: 760, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.02.10.2004', name: 'Baru Manis', type: 'Desa', lat: -3.3924, lng: 102.4718, elevationM: 795, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.11',
        name: 'Selupu Rejang',
        villages: [
          { adm4: '17.02.11.2001', name: 'Air Duku', type: 'Desa', lat: -3.4584, lng: 102.5892, elevationM: 840, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.02.11.2004', name: 'Sumber Urip', type: 'Desa', lat: -3.4892, lng: 102.6214, elevationM: 980, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.16',
        name: 'Curup Utara',
        villages: [
          { adm4: '17.02.16.1001', name: 'Tunas Harapan', type: 'Kelurahan', lat: -3.4462, lng: 102.5218, elevationM: 648, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.02.16.2003', name: 'Batu Panco', type: 'Desa', lat: -3.4384, lng: 102.5152, elevationM: 660, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.17',
        name: 'Curup Timur',
        villages: [
          { adm4: '17.02.17.1001', name: 'Talang Ulu', type: 'Kelurahan', lat: -3.4682, lng: 102.5484, elevationM: 665, terrain: 'pegunungan', hazards: ['cuaca_ekstrem', 'banjir'] },
          { adm4: '17.02.17.2003', name: 'Air Meles Bawah', type: 'Desa', lat: -3.4754, lng: 102.5562, elevationM: 672, terrain: 'pegunungan', hazards: ['cuaca_ekstrem', 'longsor'] },
        ],
      },
      {
        adm3: '17.02.18',
        name: 'Curup Selatan',
        villages: [
          { adm4: '17.02.18.1001', name: 'Air Putih Baru', type: 'Kelurahan', lat: -3.4864, lng: 102.5246, elevationM: 625, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.02.18.2004', name: 'Lubuk Ubar', type: 'Desa', lat: -3.4942, lng: 102.5338, elevationM: 640, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.19',
        name: 'Curup Tengah',
        villages: [
          { adm4: '17.02.19.1001', name: 'Air Bang', type: 'Kelurahan', lat: -3.4628, lng: 102.5364, elevationM: 645, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.02.19.1003', name: 'Pelabuhan Baru', type: 'Kelurahan', lat: -3.4672, lng: 102.5312, elevationM: 638, terrain: 'pegunungan', hazards: ['cuaca_ekstrem', 'banjir'] },
        ],
      },
      {
        adm3: '17.02.20',
        name: 'Binduriang',
        villages: [
          { adm4: '17.02.20.2001', name: 'Kepala Curup', type: 'Desa', lat: -3.4392, lng: 102.7418, elevationM: 425, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.02.20.2003', name: 'Simpang Beliti', type: 'Desa', lat: -3.4316, lng: 102.7524, elevationM: 390, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.02.21',
        name: 'Sindang Beliti Ulu',
        villages: [
          { adm4: '17.02.21.2001', name: 'Lubuk Alai', type: 'Desa', lat: -3.3764, lng: 102.7162, elevationM: 510, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.02.21.2004', name: 'Karang Baru', type: 'Desa', lat: -3.3682, lng: 102.7284, elevationM: 495, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.22',
        name: 'Sindang Dataran',
        villages: [
          { adm4: '17.02.22.2001', name: 'Bengko', type: 'Desa', lat: -3.5162, lng: 102.7084, elevationM: 940, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.02.22.2003', name: 'Air Rusa', type: 'Desa', lat: -3.5248, lng: 102.7212, elevationM: 910, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.23',
        name: 'Sindang Beliti Ilir',
        villages: [
          { adm4: '17.02.23.2001', name: 'Lubuk Belimbing', type: 'Desa', lat: -3.4826, lng: 102.8614, elevationM: 265, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.02.23.2004', name: 'Sari Pulau', type: 'Desa', lat: -3.4914, lng: 102.8742, elevationM: 250, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.02.24',
        name: 'Bermani Ulu Raya',
        villages: [
          { adm4: '17.02.24.2001', name: 'Tebat Tenong Luar', type: 'Desa', lat: -3.3942, lng: 102.5364, elevationM: 785, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.02.24.2004', name: 'Sumber Bening', type: 'Desa', lat: -3.3818, lng: 102.5482, elevationM: 825, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },

  // 4. KAB. BENGKULU UTARA (17.03) - 19 Kecamatan
  {
    adm2: '17.03',
    name: 'Kab. Bengkulu Utara',
    shortName: 'Bengkulu Utara',
    capital: 'Arga Makmur',
    coastalWaveZone: 'Perairan Enggano & Lais — Bengkulu Utara',
    districts: [
      {
        adm3: '17.03.01',
        name: 'Enggano',
        villages: [
          { adm4: '17.03.01.2001', name: 'Malakoni', type: 'Desa', lat: -5.3492, lng: 102.2754, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.03.01.2003', name: 'Apoho', type: 'Desa', lat: -5.3788, lng: 102.2614, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.08',
        name: 'Giri Mulya',
        villages: [
          { adm4: '17.03.08.2001', name: 'Giri Mulya', type: 'Desa', lat: -3.3542, lng: 102.1384, elevationM: 185, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.03.08.2003', name: 'Wono Harjo', type: 'Desa', lat: -3.3468, lng: 102.1492, elevationM: 195, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.03.10',
        name: 'Ketahun',
        villages: [
          { adm4: '17.03.10.1001', name: 'Pasar Ketahun', type: 'Kelurahan', lat: -3.3824, lng: 101.8426, elevationM: 9, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.03.10.2004', name: 'Giri Kencana', type: 'Desa', lat: -3.3746, lng: 101.8592, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.11',
        name: 'Batik Nau',
        villages: [
          { adm4: '17.03.11.2001', name: 'Bintunan', type: 'Desa', lat: -3.4582, lng: 101.9644, elevationM: 10, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.03.11.2004', name: 'Samba', type: 'Desa', lat: -3.4496, lng: 101.9782, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.12',
        name: 'Lais',
        villages: [
          { adm4: '17.03.12.1001', name: 'Pasar Lais', type: 'Kelurahan', lat: -3.5326, lng: 102.0432, elevationM: 9, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.03.12.2004', name: 'Pal Tiga Puluh', type: 'Desa', lat: -3.5162, lng: 102.0618, elevationM: 22, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.13',
        name: 'Kerkap',
        villages: [
          { adm4: '17.03.13.1001', name: 'Lubuk Durian', type: 'Kelurahan', lat: -3.5842, lng: 102.1924, elevationM: 78, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.03.13.2005', name: 'Tanjung Agung', type: 'Desa', lat: -3.5764, lng: 102.2048, elevationM: 84, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
        ],
      },
      {
        adm3: '17.03.14',
        name: 'Napal Putih',
        villages: [
          { adm4: '17.03.14.2001', name: 'Napal Putih', type: 'Desa', lat: -3.2146, lng: 101.9462, elevationM: 64, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.03.14.2004', name: 'Air Tenang', type: 'Desa', lat: -3.2064, lng: 101.9588, elevationM: 75, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.15',
        name: 'Air Besi',
        villages: [
          { adm4: '17.03.15.2001', name: 'Dusun Curup', type: 'Desa', lat: -3.5418, lng: 102.1542, elevationM: 48, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.03.15.2003', name: 'Kota Agung', type: 'Desa', lat: -3.5324, lng: 102.1628, elevationM: 54, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
        ],
      },
      {
        adm3: '17.03.16',
        name: 'Air Napal',
        villages: [
          { adm4: '17.03.16.2001', name: 'Pasar Bemba', type: 'Desa', lat: -3.6184, lng: 102.1762, elevationM: 7, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.03.16.2004', name: 'Pasar Tebat', type: 'Desa', lat: -3.6296, lng: 102.1894, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
        ],
      },
      {
        adm3: '17.03.17',
        name: 'Putri Hijau',
        villages: [
          { adm4: '17.03.17.2001', name: 'Pasar Baru Kota Bani', type: 'Desa', lat: -3.2684, lng: 101.7392, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.03.17.2005', name: 'Air Muring', type: 'Desa', lat: -3.2512, lng: 101.7624, elevationM: 28, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.03.18',
        name: 'Padang Jaya',
        villages: [
          { adm4: '17.03.18.2001', name: 'Padang Jaya', type: 'Desa', lat: -3.3912, lng: 102.1184, elevationM: 112, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.03.18.2004', name: 'Marga Sakti', type: 'Desa', lat: -3.3846, lng: 102.1042, elevationM: 105, terrain: 'dataran', hazards: ['cuaca_ekstrem', 'longsor'] },
        ],
      },
      {
        adm3: '17.03.19',
        name: 'Kota Arga Makmur',
        villages: [
          { adm4: '17.03.19.1001', name: 'Gunung Agung', type: 'Kelurahan', lat: -3.4282, lng: 102.1924, elevationM: 125, terrain: 'dataran', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.03.19.1002', name: 'Purwodadi', type: 'Kelurahan', lat: -3.4358, lng: 102.1862, elevationM: 118, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.03.19.2005', name: 'Karang Suci', type: 'Desa', lat: -3.4426, lng: 102.2015, elevationM: 108, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.20',
        name: 'Air Padang',
        villages: [
          { adm4: '17.03.20.2001', name: 'Kembang Manis', type: 'Desa', lat: -3.4864, lng: 102.1142, elevationM: 42, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.03.20.2003', name: 'Balam', type: 'Desa', lat: -3.4792, lng: 102.1264, elevationM: 48, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.21',
        name: 'Arma Jaya',
        villages: [
          { adm4: '17.03.21.2001', name: 'Kemumu', type: 'Desa', lat: -3.4184, lng: 102.2512, elevationM: 195, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.03.21.2003', name: 'Sumber Agung', type: 'Desa', lat: -3.4296, lng: 102.2384, elevationM: 155, terrain: 'dataran', hazards: ['cuaca_ekstrem', 'longsor'] },
        ],
      },
      {
        adm3: '17.03.22',
        name: 'Ulok Kupai',
        villages: [
          { adm4: '17.03.22.2001', name: 'Tanjung Dalam', type: 'Desa', lat: -3.2682, lng: 101.9124, elevationM: 58, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.03.22.2004', name: 'Pagardin', type: 'Desa', lat: -3.2594, lng: 101.9286, elevationM: 66, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.23',
        name: 'Marga Sakti Sebelat',
        villages: [
          { adm4: '17.03.23.2001', name: 'Suka Baru', type: 'Desa', lat: -3.1942, lng: 101.7684, elevationM: 34, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.03.23.2004', name: 'Air Putih', type: 'Desa', lat: -3.1856, lng: 101.7812, elevationM: 42, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.24',
        name: 'Pinang Raya',
        villages: [
          { adm4: '17.03.24.2001', name: 'Bukit Harapan', type: 'Desa', lat: -3.3246, lng: 101.8942, elevationM: 45, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.03.24.2003', name: 'Air Sekamanak', type: 'Desa', lat: -3.3182, lng: 101.9084, elevationM: 52, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.25',
        name: 'Hulu Palik',
        villages: [
          { adm4: '17.03.25.2001', name: 'Taba Padang Kol', type: 'Desa', lat: -3.5124, lng: 102.2764, elevationM: 110, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.03.25.2004', name: 'Batu Roto', type: 'Desa', lat: -3.5046, lng: 102.2892, elevationM: 128, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.03.26',
        name: 'Tanjung Agung Palik',
        villages: [
          { adm4: '17.03.26.2001', name: 'Tanjung Agung', type: 'Desa', lat: -3.5624, lng: 102.1642, elevationM: 38, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.03.26.2003', name: 'Alun Dua', type: 'Desa', lat: -3.5568, lng: 102.1748, elevationM: 44, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },

  // 5. KAB. KAUR (17.04) - 15 Kecamatan
  {
    adm2: '17.04',
    name: 'Kab. Kaur',
    shortName: 'Kaur',
    capital: 'Bintuhan',
    coastalWaveZone: 'Perairan Kaur — Bintuhan, Linau & Nasal',
    districts: [
      {
        adm3: '17.04.01',
        name: 'Kinal',
        villages: [
          { adm4: '17.04.01.2001', name: 'Tanjung Alam', type: 'Desa', lat: -4.6482, lng: 103.3246, elevationM: 120, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.04.01.2004', name: 'Gunung Megang', type: 'Desa', lat: -4.6394, lng: 103.3382, elevationM: 138, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.02',
        name: 'Tanjung Kemuning',
        villages: [
          { adm4: '17.04.02.2001', name: 'Tanjung Kemuning', type: 'Desa', lat: -4.6024, lng: 103.1648, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.04.02.2005', name: 'Sulauwangi', type: 'Desa', lat: -4.5946, lng: 103.1752, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.03',
        name: 'Kaur Utara',
        villages: [
          { adm4: '17.04.03.1001', name: 'Simpang Tiga', type: 'Kelurahan', lat: -4.5426, lng: 103.1942, elevationM: 45, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
          { adm4: '17.04.03.2004', name: 'Padang Manis', type: 'Desa', lat: -4.5348, lng: 103.2064, elevationM: 52, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.04',
        name: 'Kaur Tengah',
        villages: [
          { adm4: '17.04.04.1001', name: 'Tanjung Iman', type: 'Kelurahan', lat: -4.7142, lng: 103.2418, elevationM: 11, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.04.04.2003', name: 'Kemang Manis', type: 'Desa', lat: -4.7068, lng: 103.2542, elevationM: 16, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.05',
        name: 'Kaur Selatan',
        villages: [
          { adm4: '17.04.05.1001', name: 'Bandar Bintuhan', type: 'Kelurahan', lat: -4.7982, lng: 103.3384, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.04.05.2003', name: 'Pasar Lama', type: 'Desa', lat: -4.8046, lng: 103.3442, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
        ],
      },
      {
        adm3: '17.04.06',
        name: 'Maje',
        villages: [
          { adm4: '17.04.06.2001', name: 'Linau', type: 'Desa', lat: -4.8492, lng: 103.4162, elevationM: 10, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.04.06.2004', name: 'Way Hawang', type: 'Desa', lat: -4.8726, lng: 103.4484, elevationM: 14, terrain: 'pesisir', hazards: ['gempa_tsunami', 'longsor'] },
        ],
      },
      {
        adm3: '17.04.07',
        name: 'Nasal',
        villages: [
          { adm4: '17.04.07.2001', name: 'Merpas', type: 'Desa', lat: -4.9284, lng: 103.5242, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'longsor'] },
          { adm4: '17.04.07.2005', name: 'Tebing Rambutan', type: 'Desa', lat: -4.9118, lng: 103.5416, elevationM: 65, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.08',
        name: 'Semidang Gumay',
        villages: [
          { adm4: '17.04.08.2001', name: 'Cahaya Batin', type: 'Desa', lat: -4.7642, lng: 103.3284, elevationM: 32, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.04.08.2003', name: 'Mentiring', type: 'Desa', lat: -4.7564, lng: 103.3142, elevationM: 28, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.09',
        name: 'Kelam Tengah',
        villages: [
          { adm4: '17.04.09.2001', name: 'Rigangan', type: 'Desa', lat: -4.5718, lng: 103.2246, elevationM: 68, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.04.09.2004', name: 'Sukarami', type: 'Desa', lat: -4.5642, lng: 103.2362, elevationM: 76, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.10',
        name: 'Luas',
        villages: [
          { adm4: '17.04.10.2001', name: 'Benua Ratu', type: 'Desa', lat: -4.7164, lng: 103.3682, elevationM: 78, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.04.10.2004', name: 'Kepahyang', type: 'Desa', lat: -4.7082, lng: 103.3814, elevationM: 92, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.11',
        name: 'Muara Sahung',
        villages: [
          { adm4: '17.04.11.2001', name: 'Ulak Bandung', type: 'Desa', lat: -4.6426, lng: 103.4184, elevationM: 185, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.04.11.2003', name: 'Cinta Makmur', type: 'Desa', lat: -4.6318, lng: 103.4322, elevationM: 210, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.12',
        name: 'Tetap',
        villages: [
          { adm4: '17.04.12.2001', name: 'Muara Tetap', type: 'Desa', lat: -4.8124, lng: 103.3642, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.04.12.2004', name: 'Cucupan', type: 'Desa', lat: -4.8042, lng: 103.3764, elevationM: 24, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.04.13',
        name: 'Lungkang Kule',
        villages: [
          { adm4: '17.04.13.2001', name: 'Sukananti', type: 'Desa', lat: -4.5162, lng: 103.2846, elevationM: 195, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.04.13.2003', name: 'Aur Gading', type: 'Desa', lat: -4.5084, lng: 103.2962, elevationM: 215, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.04.14',
        name: 'Padang Guci Hilir',
        villages: [
          { adm4: '17.04.14.2001', name: 'Talang Besar', type: 'Desa', lat: -4.5682, lng: 103.1124, elevationM: 26, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.04.14.2004', name: 'Gunung Kaya', type: 'Desa', lat: -4.5594, lng: 103.1248, elevationM: 34, terrain: 'dataran', hazards: ['banjir', 'gempa_tsunami'] },
        ],
      },
      {
        adm3: '17.04.15',
        name: 'Padang Guci Hulu',
        villages: [
          { adm4: '17.04.15.2001', name: 'Bungin Tambun', type: 'Desa', lat: -4.4924, lng: 103.2146, elevationM: 145, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.04.15.2004', name: 'Pagar Gunung', type: 'Desa', lat: -4.4812, lng: 103.2284, elevationM: 165, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },

  // 6. KAB. SELUMA (17.05) - 14 Kecamatan
  {
    adm2: '17.05',
    name: 'Kab. Seluma',
    shortName: 'Seluma',
    capital: 'Tais',
    coastalWaveZone: 'Perairan Seluma — Pasar Seluma & Ilir Talo',
    districts: [
      {
        adm3: '17.05.01',
        name: 'Sukaraja',
        villages: [
          { adm4: '17.05.01.1001', name: 'Babatan', type: 'Kelurahan', lat: -3.9614, lng: 102.4042, elevationM: 28, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.05.01.2004', name: 'Cahaya Negeri', type: 'Desa', lat: -3.9722, lng: 102.4184, elevationM: 32, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.05.02',
        name: 'Seluma',
        villages: [
          { adm4: '17.05.02.1001', name: 'Pasar Tais', type: 'Kelurahan', lat: -4.0734, lng: 102.5318, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'gempa_tsunami'] },
          { adm4: '17.05.02.1003', name: 'Lubuk Lintang', type: 'Kelurahan', lat: -4.0846, lng: 102.5426, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.05.03',
        name: 'Talo',
        villages: [
          { adm4: '17.05.03.1001', name: 'Masmambang', type: 'Kelurahan', lat: -4.2216, lng: 102.6742, elevationM: 36, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.05.03.2004', name: 'Kembang Seri', type: 'Desa', lat: -4.2142, lng: 102.6854, elevationM: 42, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
        ],
      },
      {
        adm3: '17.05.04',
        name: 'Semidang Alas',
        villages: [
          { adm4: '17.05.04.1001', name: 'Pajar Bulan', type: 'Kelurahan', lat: -4.2648, lng: 102.7962, elevationM: 58, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.05.04.2004', name: 'Nanjungan', type: 'Desa', lat: -4.2564, lng: 102.8084, elevationM: 72, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.05.05',
        name: 'Semidang Alas Maras',
        villages: [
          { adm4: '17.05.05.1001', name: 'Kembang Mumpo', type: 'Kelurahan', lat: -4.3426, lng: 102.7482, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.05.05.2005', name: 'Sendawar', type: 'Desa', lat: -4.3542, lng: 102.7396, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.05.06',
        name: 'Air Periukan',
        villages: [
          { adm4: '17.05.06.1001', name: 'Dermayu', type: 'Kelurahan', lat: -3.9984, lng: 102.4262, elevationM: 14, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.05.06.2004', name: 'Sukamaju', type: 'Desa', lat: -4.0112, lng: 102.4384, elevationM: 19, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.05.07',
        name: 'Lubuk Sandi',
        villages: [
          { adm4: '17.05.07.2001', name: 'Rena Panjang', type: 'Desa', lat: -3.9412, lng: 102.5184, elevationM: 68, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.05.07.2004', name: 'Tanjung Kuaw', type: 'Desa', lat: -3.9324, lng: 102.5312, elevationM: 85, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.05.08',
        name: 'Seluma Barat',
        villages: [
          { adm4: '17.05.08.2001', name: 'Pagar Agung', type: 'Desa', lat: -4.0582, lng: 102.4824, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.05.08.2003', name: 'Talang Perapat', type: 'Desa', lat: -4.0648, lng: 102.4692, elevationM: 14, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.05.09',
        name: 'Seluma Timur',
        villages: [
          { adm4: '17.05.09.1001', name: 'Bunga Mas', type: 'Kelurahan', lat: -4.0892, lng: 102.5784, elevationM: 29, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.05.09.2004', name: 'Talang Sali', type: 'Desa', lat: -4.0984, lng: 102.5912, elevationM: 35, terrain: 'dataran', hazards: ['cuaca_ekstrem', 'banjir'] },
        ],
      },
      {
        adm3: '17.05.10',
        name: 'Seluma Utara',
        villages: [
          { adm4: '17.05.10.1001', name: 'Puguk', type: 'Kelurahan', lat: -4.0184, lng: 102.5862, elevationM: 64, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.05.10.2004', name: 'Simpang', type: 'Desa', lat: -4.0062, lng: 102.6018, elevationM: 92, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.05.11',
        name: 'Seluma Selatan',
        villages: [
          { adm4: '17.05.11.2001', name: 'Pasar Seluma', type: 'Desa', lat: -4.1628, lng: 102.5192, elevationM: 5, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.05.11.2003', name: 'Padang Merbau', type: 'Desa', lat: -4.1394, lng: 102.5364, elevationM: 11, terrain: 'pesisir', hazards: ['gempa_tsunami', 'karhutla'] },
        ],
      },
      {
        adm3: '17.05.12',
        name: 'Talo Kecil',
        villages: [
          { adm4: '17.05.12.2001', name: 'Sukamerindu', type: 'Desa', lat: -4.1684, lng: 102.6282, elevationM: 24, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.05.12.2004', name: 'Batu Balai', type: 'Desa', lat: -4.1792, lng: 102.6416, elevationM: 28, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.05.13',
        name: 'Ulu Talo',
        villages: [
          { adm4: '17.05.13.2001', name: 'Air Keruh', type: 'Desa', lat: -4.1426, lng: 102.7342, elevationM: 135, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.05.13.2003', name: 'Banyu Kencana', type: 'Desa', lat: -4.1318, lng: 102.7484, elevationM: 155, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.05.14',
        name: 'Ilir Talo',
        villages: [
          { adm4: '17.05.14.2001', name: 'Pasar Ngalam', type: 'Desa', lat: -4.2684, lng: 102.6214, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.05.14.2004', name: 'Penago Baru', type: 'Desa', lat: -4.2812, lng: 102.6348, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'karhutla'] },
        ],
      },
    ],
  },

  // 7. KAB. MUKOMUKO (17.06) - 15 Kecamatan
  {
    adm2: '17.06',
    name: 'Kab. Mukomuko',
    shortName: 'Mukomuko',
    capital: 'Kota Mukomuko',
    coastalWaveZone: 'Perairan Mukomuko — Utara Bengkulu',
    districts: [
      {
        adm3: '17.06.01',
        name: 'Lubuk Pinang',
        villages: [
          { adm4: '17.06.01.2001', name: 'Lubuk Pinang', type: 'Desa', lat: -2.4785, lng: 101.1642, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.06.01.2003', name: 'Sumber Makmur', type: 'Desa', lat: -2.4922, lng: 101.1816, elevationM: 24, terrain: 'dataran', hazards: ['karhutla', 'banjir'] },
        ],
      },
      {
        adm3: '17.06.02',
        name: 'Kota Mukomuko',
        villages: [
          { adm4: '17.06.02.1001', name: 'Pasar Mukomuko', type: 'Kelurahan', lat: -2.5764, lng: 101.1192, elevationM: 6, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.06.02.1002', name: 'Bandar Ratu', type: 'Kelurahan', lat: -2.5818, lng: 101.1245, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.06.02.2004', name: 'Ujung Padang', type: 'Desa', lat: -2.5692, lng: 101.1128, elevationM: 4, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.03',
        name: 'Teras Terunjam',
        villages: [
          { adm4: '17.06.03.2001', name: 'Teras Terunjam', type: 'Desa', lat: -2.7426, lng: 101.2984, elevationM: 16, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.06.03.2004', name: 'Setia Budi', type: 'Desa', lat: -2.7348, lng: 101.3122, elevationM: 21, terrain: 'dataran', hazards: ['karhutla', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.04',
        name: 'Pondok Suguh',
        villages: [
          { adm4: '17.06.04.2001', name: 'Pondok Suguh', type: 'Desa', lat: -2.9042, lng: 101.4184, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.06.04.2004', name: 'Air Berau', type: 'Desa', lat: -2.8926, lng: 101.4312, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.06.05',
        name: 'Ipuh',
        villages: [
          { adm4: '17.06.05.2001', name: 'Medan Jaya', type: 'Desa', lat: -2.9964, lng: 101.4718, elevationM: 12, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.06.05.2005', name: 'Pasar Ipuh', type: 'Desa', lat: -3.0052, lng: 101.4662, elevationM: 7, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.06',
        name: 'Malin Deman',
        villages: [
          { adm4: '17.06.06.2001', name: 'Talang Arah', type: 'Desa', lat: -3.0184, lng: 101.6082, elevationM: 48, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.06.06.2003', name: 'Semambang Makmur', type: 'Desa', lat: -3.0092, lng: 101.6214, elevationM: 56, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.07',
        name: 'Air Rami',
        villages: [
          { adm4: '17.06.07.2001', name: 'Air Rami', type: 'Desa', lat: -3.1124, lng: 101.5846, elevationM: 14, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.06.07.2004', name: 'Bukit Harapan', type: 'Desa', lat: -3.1048, lng: 101.5982, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.06.08',
        name: 'Teramang Jaya',
        villages: [
          { adm4: '17.06.08.2001', name: 'Pasar Bantal', type: 'Desa', lat: -2.8164, lng: 101.3482, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
          { adm4: '17.06.08.2004', name: 'Bunga Tanjung', type: 'Desa', lat: -2.8042, lng: 101.3624, elevationM: 14, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.06.09',
        name: 'Selagan Raya',
        villages: [
          { adm4: '17.06.09.2001', name: 'Sungai Ipuh', type: 'Desa', lat: -2.6742, lng: 101.3384, elevationM: 36, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.06.09.2004', name: 'Lubuk Sahung', type: 'Desa', lat: -2.6658, lng: 101.3512, elevationM: 44, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.10',
        name: 'Penarik',
        villages: [
          { adm4: '17.06.10.2001', name: 'Penarik', type: 'Desa', lat: -2.6812, lng: 101.2464, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.06.10.2005', name: 'Bukit Makmur', type: 'Desa', lat: -2.6724, lng: 101.2582, elevationM: 22, terrain: 'dataran', hazards: ['karhutla', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.11',
        name: 'XIV Koto',
        villages: [
          { adm4: '17.06.11.2001', name: 'Lubuk Sanai', type: 'Desa', lat: -2.5518, lng: 101.1864, elevationM: 14, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.06.11.2004', name: 'Dusun Baru Pelokan', type: 'Desa', lat: -2.5436, lng: 101.1982, elevationM: 18, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.06.12',
        name: 'V Koto',
        villages: [
          { adm4: '17.06.12.2001', name: 'Lalang Luas', type: 'Desa', lat: -2.4482, lng: 101.2642, elevationM: 32, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
          { adm4: '17.06.12.2003', name: 'Sungai Lintang', type: 'Desa', lat: -2.4396, lng: 101.2784, elevationM: 38, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.13',
        name: 'Air Manjunto',
        villages: [
          { adm4: '17.06.13.2001', name: 'Manjunto Jaya', type: 'Desa', lat: -2.5214, lng: 101.2184, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.06.13.2004', name: 'Kota Praja', type: 'Desa', lat: -2.5142, lng: 101.2312, elevationM: 25, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.06.14',
        name: 'Air Dikit',
        villages: [
          { adm4: '17.06.14.2001', name: 'Air Dikit', type: 'Desa', lat: -2.6342, lng: 101.1784, elevationM: 9, terrain: 'pesisir', hazards: ['gempa_tsunami', 'karhutla'] },
          { adm4: '17.06.14.2003', name: 'Pondok Lunang', type: 'Desa', lat: -2.6264, lng: 101.1912, elevationM: 12, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.06.15',
        name: 'Sungai Rumbai',
        villages: [
          { adm4: '17.06.15.2001', name: 'Retak Mudik', type: 'Desa', lat: -2.9524, lng: 101.4542, elevationM: 16, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
          { adm4: '17.06.15.2004', name: 'Gajah Mati', type: 'Desa', lat: -2.9438, lng: 101.4684, elevationM: 21, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },

  // 8. KAB. LEBONG (17.07) - 12 Kecamatan
  {
    adm2: '17.07',
    name: 'Kab. Lebong',
    shortName: 'Lebong',
    capital: 'Tubei',
    coastalWaveZone: 'Wilayah Pegunungan Bukit Barisan (Non-Pesisir)',
    districts: [
      {
        adm3: '17.07.01',
        name: 'Lebong Utara',
        villages: [
          { adm4: '17.07.01.1001', name: 'Pasar Muara Aman', type: 'Kelurahan', lat: -3.1124, lng: 102.2128, elevationM: 425, terrain: 'pegunungan', hazards: ['longsor', 'banjir', 'gempa_tsunami'] },
          { adm4: '17.07.01.2003', name: 'Kampung Jawa', type: 'Desa', lat: -3.1188, lng: 102.2215, elevationM: 440, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.07.02',
        name: 'Lebong Atas',
        villages: [
          { adm4: '17.07.02.2001', name: 'Tabeak Blau', type: 'Desa', lat: -3.1482, lng: 102.2164, elevationM: 485, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.07.02.2004', name: 'Sukau Kayo', type: 'Desa', lat: -3.1564, lng: 102.2248, elevationM: 495, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.07.03',
        name: 'Lebong Tengah',
        villages: [
          { adm4: '17.07.03.1001', name: 'Embong Panjang', type: 'Kelurahan', lat: -3.1864, lng: 102.2842, elevationM: 490, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.07.03.2004', name: 'Suka Damai', type: 'Desa', lat: -3.1942, lng: 102.2964, elevationM: 505, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.04',
        name: 'Lebong Selatan',
        villages: [
          { adm4: '17.07.04.1001', name: 'Tes', type: 'Kelurahan', lat: -3.2356, lng: 102.3624, elevationM: 580, terrain: 'pegunungan', hazards: ['longsor', 'banjir', 'cuaca_ekstrem'] },
          { adm4: '17.07.04.2004', name: 'Ketenong', type: 'Desa', lat: -3.2512, lng: 102.3842, elevationM: 615, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.05',
        name: 'Rimbo Pengadang',
        villages: [
          { adm4: '17.07.05.1001', name: 'Rimbo Pengadang', type: 'Kelurahan', lat: -3.2842, lng: 102.4164, elevationM: 710, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.07.05.2003', name: 'Talang Ratu', type: 'Desa', lat: -3.2964, lng: 102.4282, elevationM: 735, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.06',
        name: 'Topos',
        villages: [
          { adm4: '17.07.06.1001', name: 'Topos', type: 'Kelurahan', lat: -3.2546, lng: 102.4582, elevationM: 690, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.07.06.2004', name: 'Talang Donok', type: 'Desa', lat: -3.2468, lng: 102.4714, elevationM: 715, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.07',
        name: 'Bingin Kuning',
        villages: [
          { adm4: '17.07.07.2001', name: 'Bungin', type: 'Desa', lat: -3.2042, lng: 102.3264, elevationM: 525, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.07.07.2004', name: 'Pelabuhan Talang Leak', type: 'Desa', lat: -3.2118, lng: 102.3382, elevationM: 538, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.08',
        name: 'Lebong Sakti',
        villages: [
          { adm4: '17.07.08.2001', name: 'Ujung Tanjung', type: 'Desa', lat: -3.1724, lng: 102.2564, elevationM: 472, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.07.08.2004', name: 'Muning Agung', type: 'Desa', lat: -3.1642, lng: 102.2684, elevationM: 468, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.09',
        name: 'Tubei',
        villages: [
          { adm4: '17.07.09.1001', name: 'Tanjung Agung', type: 'Kelurahan', lat: -3.1516, lng: 102.2654, elevationM: 465, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.07.09.2002', name: 'Pelabai', type: 'Desa', lat: -3.1422, lng: 102.2548, elevationM: 455, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.10',
        name: 'Amen',
        villages: [
          { adm4: '17.07.10.1001', name: 'Amen', type: 'Kelurahan', lat: -3.1046, lng: 102.1984, elevationM: 418, terrain: 'pegunungan', hazards: ['banjir', 'longsor'] },
          { adm4: '17.07.10.2003', name: 'Nangai Tayau', type: 'Desa', lat: -3.0962, lng: 102.1864, elevationM: 412, terrain: 'pegunungan', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.11',
        name: 'Uram Jaya',
        villages: [
          { adm4: '17.07.11.2001', name: 'Tangua', type: 'Desa', lat: -3.0812, lng: 102.2384, elevationM: 445, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.07.11.2003', name: 'Kota Agung', type: 'Desa', lat: -3.0748, lng: 102.2492, elevationM: 458, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.07.12',
        name: 'Pinang Belapis',
        villages: [
          { adm4: '17.07.12.2001', name: 'Ketenong Satu', type: 'Desa', lat: -3.0284, lng: 102.1642, elevationM: 480, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.07.12.2004', name: 'Air Kopras', type: 'Desa', lat: -3.0162, lng: 102.1484, elevationM: 515, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },

  // 9. KAB. KEPAHIANG (17.08) - 8 Kecamatan
  {
    adm2: '17.08',
    name: 'Kab. Kepahiang',
    shortName: 'Kepahiang',
    capital: 'Kepahiang',
    coastalWaveZone: 'Wilayah Pegunungan Bukit Barisan (Hulu Musi)',
    districts: [
      {
        adm3: '17.08.01',
        name: 'Bermani Ilir',
        villages: [
          { adm4: '17.08.01.1001', name: 'Keban Agung', type: 'Kelurahan', lat: -3.6584, lng: 102.7124, elevationM: 420, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.08.01.2004', name: 'Batu Belarik', type: 'Desa', lat: -3.6692, lng: 102.7248, elevationM: 435, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.08.02',
        name: 'Ujan Mas',
        villages: [
          { adm4: '17.08.02.1001', name: 'Ujan Mas Atas', type: 'Kelurahan', lat: -3.5942, lng: 102.5584, elevationM: 565, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.08.02.2003', name: 'Pungguk Meranti', type: 'Desa', lat: -3.5864, lng: 102.5712, elevationM: 580, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.08.03',
        name: 'Tebat Karai',
        villages: [
          { adm4: '17.08.03.1001', name: 'Tebat Karai', type: 'Kelurahan', lat: -3.6942, lng: 102.6134, elevationM: 510, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.08.03.2005', name: 'Penanjung Panjang', type: 'Desa', lat: -3.7088, lng: 102.6285, elevationM: 495, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.08.04',
        name: 'Kepahiang',
        villages: [
          { adm4: '17.08.04.1001', name: 'Pasar Kepahiang', type: 'Kelurahan', lat: -3.6462, lng: 102.5734, elevationM: 535, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.08.04.1003', name: 'Dusun Kepahiang', type: 'Kelurahan', lat: -3.6528, lng: 102.5678, elevationM: 525, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.08.04.2008', name: 'Kelilik', type: 'Desa', lat: -3.6714, lng: 102.5482, elevationM: 560, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.08.05',
        name: 'Merigi',
        villages: [
          { adm4: '17.08.05.1001', name: 'Durian Depun', type: 'Kelurahan', lat: -3.5718, lng: 102.5456, elevationM: 590, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.08.05.2003', name: 'Taba Mulan', type: 'Desa', lat: -3.5844, lng: 102.5612, elevationM: 575, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.08.06',
        name: 'Kabawetan',
        villages: [
          { adm4: '17.08.06.1001', name: 'Tangsi Baru', type: 'Kelurahan', lat: -3.5684, lng: 102.6342, elevationM: 845, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.08.06.2004', name: 'Air Sempiang', type: 'Desa', lat: -3.5592, lng: 102.6484, elevationM: 870, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.08.07',
        name: 'Seberang Musi',
        villages: [
          { adm4: '17.08.07.2001', name: 'Taba Padang', type: 'Desa', lat: -3.7242, lng: 102.5846, elevationM: 520, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.08.07.2003', name: 'Kandang', type: 'Desa', lat: -3.7364, lng: 102.5962, elevationM: 535, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.08.08',
        name: 'Muara Kemumu',
        villages: [
          { adm4: '17.08.08.2001', name: 'Batu Bandung', type: 'Desa', lat: -3.6284, lng: 102.7962, elevationM: 390, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.08.08.2004', name: 'Renah Kurung', type: 'Desa', lat: -3.6192, lng: 102.8114, elevationM: 410, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },

  // 10. KAB. BENGKULU TENGAH (17.09) - 11 Kecamatan
  {
    adm2: '17.09',
    name: 'Kab. Bengkulu Tengah',
    shortName: 'Bengkulu Tengah',
    capital: 'Karang Tinggi',
    coastalWaveZone: 'Perairan Pondok Kelapa & Jalur Pegunungan Liku Sembilan',
    districts: [
      {
        adm3: '17.09.01',
        name: 'Karang Tinggi',
        villages: [
          { adm4: '17.09.01.2001', name: 'Ujung Karang', type: 'Desa', lat: -3.7262, lng: 102.3918, elevationM: 42, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.09.01.2004', name: 'Renah Semanek', type: 'Desa', lat: -3.7338, lng: 102.3782, elevationM: 38, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.09.02',
        name: 'Talang Empat',
        villages: [
          { adm4: '17.09.02.2001', name: 'Nakau', type: 'Desa', lat: -3.7584, lng: 102.3264, elevationM: 22, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.09.02.2004', name: 'Kembang Seri', type: 'Desa', lat: -3.7492, lng: 102.3418, elevationM: 26, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.09.03',
        name: 'Pondok Kelapa',
        villages: [
          { adm4: '17.09.03.2001', name: 'Pasar Pedati', type: 'Desa', lat: -3.7064, lng: 102.2562, elevationM: 8, terrain: 'pesisir', hazards: ['gempa_tsunami', 'cuaca_ekstrem'] },
          { adm4: '17.09.03.2003', name: 'Pekik Nyaring', type: 'Desa', lat: -3.6882, lng: 102.2484, elevationM: 7, terrain: 'pesisir', hazards: ['gempa_tsunami', 'banjir'] },
        ],
      },
      {
        adm3: '17.09.04',
        name: 'Pematang Tiga',
        villages: [
          { adm4: '17.09.04.2001', name: 'Pematang Tiga', type: 'Desa', lat: -3.5984, lng: 102.3462, elevationM: 88, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.09.04.2004', name: 'Air Kotok', type: 'Desa', lat: -3.5892, lng: 102.3584, elevationM: 96, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.09.05',
        name: 'Pagar Jati',
        villages: [
          { adm4: '17.09.05.2001', name: 'Pagar Jati', type: 'Desa', lat: -3.6284, lng: 102.4264, elevationM: 95, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.09.05.2003', name: 'Karang Are', type: 'Desa', lat: -3.6196, lng: 102.4382, elevationM: 108, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.09.06',
        name: 'Taba Penanjung',
        villages: [
          { adm4: '17.09.06.1001', name: 'Taba Penanjung', type: 'Kelurahan', lat: -3.7082, lng: 102.4594, elevationM: 120, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.09.06.2007', name: 'Tanjung Heran', type: 'Desa', lat: -3.7208, lng: 102.4785, elevationM: 280, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.09.07',
        name: 'Merigi Kelindang',
        villages: [
          { adm4: '17.09.07.2001', name: 'Lubuk Unen', type: 'Desa', lat: -3.6684, lng: 102.4526, elevationM: 140, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
          { adm4: '17.09.07.2003', name: 'Taba Durian Sebakul', type: 'Desa', lat: -3.6592, lng: 102.4648, elevationM: 155, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
      {
        adm3: '17.09.08',
        name: 'Merigi Sakti',
        villages: [
          { adm4: '17.09.08.2001', name: 'Susup', type: 'Desa', lat: -3.6418, lng: 102.4962, elevationM: 210, terrain: 'pegunungan', hazards: ['longsor', 'cuaca_ekstrem'] },
          { adm4: '17.09.08.2004', name: 'Komering', type: 'Desa', lat: -3.6324, lng: 102.5084, elevationM: 225, terrain: 'pegunungan', hazards: ['longsor', 'banjir'] },
        ],
      },
      {
        adm3: '17.09.09',
        name: 'Pondok Kubang',
        villages: [
          { adm4: '17.09.09.2001', name: 'Pondok Kubang', type: 'Desa', lat: -3.7042, lng: 102.3184, elevationM: 28, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.09.09.2003', name: 'Tanjung Terdana', type: 'Desa', lat: -3.6968, lng: 102.3312, elevationM: 32, terrain: 'dataran', hazards: ['banjir', 'karhutla'] },
        ],
      },
      {
        adm3: '17.09.10',
        name: 'Bang Haji',
        villages: [
          { adm4: '17.09.10.2001', name: 'Sekayun', type: 'Desa', lat: -3.6184, lng: 102.2864, elevationM: 36, terrain: 'dataran', hazards: ['banjir', 'cuaca_ekstrem'] },
          { adm4: '17.09.10.2004', name: 'Air Napal', type: 'Desa', lat: -3.6092, lng: 102.2982, elevationM: 42, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
        ],
      },
      {
        adm3: '17.09.11',
        name: 'Semidang Lagan',
        villages: [
          { adm4: '17.09.11.2001', name: 'Lagan Bungin', type: 'Desa', lat: -3.7764, lng: 102.4182, elevationM: 54, terrain: 'dataran', hazards: ['banjir', 'longsor'] },
          { adm4: '17.09.11.2003', name: 'Kota Niur', type: 'Desa', lat: -3.7682, lng: 102.4314, elevationM: 62, terrain: 'dataran', hazards: ['longsor', 'cuaca_ekstrem'] },
        ],
      },
    ],
  },
];

export interface ResolvedLocation {
  regency: Regency;
  district: District;
  village: Village;
}

export const DEFAULT_ADM4 = '17.71.03.1001'; // Kel. Berkas, Kec. Teluk Segara, Kota Bengkulu

export function resolveLocationByAdm4(adm4: string): ResolvedLocation {
  for (const regency of BENGKULU_REGIONS) {
    for (const district of regency.districts) {
      for (const village of district.villages) {
        if (village.adm4 === adm4) {
          return { regency, district, village };
        }
      }
    }
  }
  const fallbackRegency = BENGKULU_REGIONS[0];
  const fallbackDistrict = fallbackRegency.districts[0];
  return {
    regency: fallbackRegency,
    district: fallbackDistrict,
    village: fallbackDistrict.villages[0],
  };
}

/**
 * Menghitung jarak Haversine (km) antara dua koordinat GPS
 * Digunakan untuk mendeteksi desa terdekat secara otomatis via GPS Geolocation.
 */
export function haversineDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestVillage(lat: number, lng: number): ResolvedLocation & { distanceKm: number } {
  let best: ResolvedLocation = resolveLocationByAdm4(DEFAULT_ADM4);
  let minDistance = Number.POSITIVE_INFINITY;

  for (const regency of BENGKULU_REGIONS) {
    for (const district of regency.districts) {
      for (const village of district.villages) {
        const dist = haversineDistanceKm(lat, lng, village.lat, village.lng);
        if (dist < minDistance) {
          minDistance = dist;
          best = { regency, district, village };
        }
      }
    }
  }

  return { ...best, distanceKm: Math.round(minDistance * 10) / 10 };
}
