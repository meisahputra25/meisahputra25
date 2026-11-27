import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '4mb' }));

interface StoredReport {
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
  status: 'terkirim' | 'diverifikasi';
}

const reportsStore: StoredReport[] = [
  {
    id: 'rpt-initial-1',
    hazardType: 'Genangan Banjir',
    regencyName: 'Kota Bengkulu',
    districtName: 'Muara Bangkahulu',
    villageName: 'Rawa Makmur',
    adm4: '17.71.04.1003',
    lat: -3.7765,
    lng: 102.2752,
    description: 'Genangan air setinggi ±25 cm di jalan lingkungan akibat hujan deras sejak dini hari dan pasang air Sungai Air Bengkulu.',
    reporterName: 'Warga Rawa Makmur',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    status: 'diverifikasi',
  },
  {
    id: 'rpt-initial-2',
    hazardType: 'Longsor Jalan',
    regencyName: 'Kab. Bengkulu Tengah',
    districtName: 'Taba Penanjung',
    villageName: 'Tanjung Heran',
    adm4: '17.09.06.2007',
    lat: -3.7208,
    lng: 102.4785,
    description: 'Material tanah dan ranting pohon menutup sebagian bahu jalan lintas Bengkulu–Kepahiang di kawasan Liku Sembilan KM 34.',
    reporterName: 'Relawan Taba Penanjung',
    createdAt: new Date(Date.now() - 110 * 60 * 1000).toISOString(),
    status: 'diverifikasi',
  },
];

/**
 * Proxy endpoint untuk API Prakiraan Cuaca Terbuka BMKG tingkat Desa/Kelurahan (adm4).
 * Endpoint resmi BMKG: https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4={kode_desa}
 */
app.get('/api/bmkg/weather', async (req, res) => {
  const adm4 = String(req.query.adm4 || '').trim();
  if (!adm4 || !/^\d{2}\.\d{2}\.\d{2}\.\d{4}$/.test(adm4)) {
    res.status(400).json({ error: 'Kode wilayah adm4 tidak valid. Contoh: 17.71.03.1001' });
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const bmkgUrl = `https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4=${encodeURIComponent(adm4)}`;
    const upstream = await fetch(bmkgUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'BengkuluTangguh-PWA/1.0',
        Accept: 'application/json',
      },
    });
    clearTimeout(timeout);

    if (!upstream.ok) {
      res.status(502).json({
        source: 'unavailable',
        status: upstream.status,
        message: 'Layanan BMKG sedang sibuk, gunakan data fallback lokal.',
      });
      return;
    }

    const data = await upstream.json();
    res.setHeader('Cache-Control', 'public, max-age=900');
    res.json({ source: 'bmkg-live', data });
  } catch (err) {
    clearTimeout(timeout);
    res.status(504).json({
      source: 'unavailable',
      message: err instanceof Error ? err.message : 'Gagal menjangkau server BMKG',
    });
  }
});

/**
 * Proxy endpoint untuk Data Gempa Bumi Terkini & Gempa Dirasakan BMKG (TEWS).
 * Endpoint resmi BMKG: https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json
 */
app.get('/api/bmkg/earthquake', async (_req, res) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);

  try {
    const upstream = await fetch('https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json', {
      signal: controller.signal,
      headers: {
        'User-Agent': 'BengkuluTangguh-PWA/1.0',
        Accept: 'application/json',
      },
    });
    clearTimeout(timeout);

    if (!upstream.ok) {
      res.status(502).json({ source: 'unavailable' });
      return;
    }

    const data = await upstream.json();
    res.setHeader('Cache-Control', 'public, max-age=180');
    res.json({ source: 'bmkg-live', data });
  } catch {
    clearTimeout(timeout);
    res.status(504).json({ source: 'unavailable' });
  }
});

/**
 * Endpoint Crowdsourcing Lapor Cepat Masyarakat
 */
app.get('/api/reports', (_req, res) => {
  res.json({ reports: reportsStore.slice(0, 30) });
});

app.post('/api/reports', (req, res) => {
  const body = req.body as Partial<StoredReport> | undefined;
  if (!body || !body.hazardType || !body.villageName || !body.description) {
    res.status(400).json({ error: 'Jenis kejadian, lokasi desa, dan keterangan wajib diisi.' });
    return;
  }

  const newReport: StoredReport = {
    id: `rpt-${Date.now()}`,
    hazardType: String(body.hazardType).slice(0, 80),
    regencyName: String(body.regencyName || 'Provinsi Bengkulu').slice(0, 80),
    districtName: String(body.districtName || '-').slice(0, 80),
    villageName: String(body.villageName).slice(0, 80),
    adm4: String(body.adm4 || '').slice(0, 20),
    lat: typeof body.lat === 'number' ? body.lat : null,
    lng: typeof body.lng === 'number' ? body.lng : null,
    description: String(body.description).slice(0, 500),
    reporterName: String(body.reporterName || 'Warga Setempat').slice(0, 80),
    photoDataUrl: typeof body.photoDataUrl === 'string' && body.photoDataUrl.startsWith('data:image/')
      ? body.photoDataUrl.slice(0, 1_500_000)
      : undefined,
    createdAt: new Date().toISOString(),
    status: 'terkirim',
  };

  reportsStore.unshift(newReport);
  if (reportsStore.length > 50) {
    reportsStore.length = 50;
  }

  res.status(201).json({ report: newReport });
});

async function startServer() {
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    Boolean(process.env.K_SERVICE);
  const httpServer = http.createServer(app);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`BPBD Mukomuko server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
