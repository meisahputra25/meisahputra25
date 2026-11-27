import React, { useEffect, useState } from 'react';
import { Camera, CheckCircle2, LocateFixed, MessageCircle, Send } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../data/disasterData';
import { CitizenReport, District, Regency, Village } from '../types/disaster';

interface QuickReportFormProps {
  regency: Regency;
  district: District;
  village: Village;
}

const LOCAL_REPORTS_KEY = 'bengkulu_tangguh_local_reports_v1';

const HAZARD_OPTIONS = [
  'Genangan / Banjir',
  'Tanah Longsor',
  'Angin Kencang / Pohon Tumbang',
  'Gelombang Pasang / Abrasi',
  'Karhutla / Titik Asap',
  'Kerusakan Akibat Gempa',
];

export const QuickReportForm: React.FC<QuickReportFormProps> = ({
  regency,
  district,
  village,
}) => {
  const [hazardType, setHazardType] = useState(HAZARD_OPTIONS[0]);
  const [reporterName, setReporterName] = useState('');
  const [description, setDescription] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>({
    lat: village.lat,
    lng: village.lng,
  });
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [isLocating, setIsLocating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [reports, setReports] = useState<CitizenReport[]>([]);

  useEffect(() => {
    setCoords({ lat: village.lat, lng: village.lng });
  }, [village.lat, village.lng]);

  useEffect(() => {
    const loadReports = async () => {
      let localList: CitizenReport[] = [];
      try {
        const raw = localStorage.getItem(LOCAL_REPORTS_KEY);
        if (raw) localList = JSON.parse(raw) as CitizenReport[];
      } catch {
        localList = [];
      }

      try {
        const res = await fetch('/api/reports');
        if (res.ok) {
          const data = (await res.json()) as { reports?: CitizenReport[] };
          const serverReports = data.reports || [];
          const merged = [...localList, ...serverReports].filter(
            (item, idx, arr) => arr.findIndex((x) => x.id === item.id) === idx
          );
          setReports(merged.slice(0, 12));
          return;
        }
      } catch {
        // Offline mode: fallback to local reports
      }
      setReports(localList);
    };

    loadReports();
  }, []);

  const handleCaptureGps = () => {
    if (!navigator.geolocation) {
      setFeedback('Perangkat tidak mendukung GPS; koordinat pusat desa digunakan.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        });
        setIsLocating(false);
        setFeedback('Koordinat GPS akurat berhasil diperbarui.');
      },
      () => {
        setIsLocating(false);
        setFeedback('Izin GPS tidak tersedia; menggunakan koordinat desa terpilih.');
      },
      { enableHighAccuracy: true, timeout: 6000 }
    );
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setPhotoDataUrl(canvas.toDataURL('image/jpeg', 0.72));
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setFeedback('Mohon isi keterangan singkat kondisi lapangan.');
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const payload = {
      hazardType,
      regencyName: regency.name,
      districtName: district.name,
      villageName: `${village.type} ${village.name}`,
      adm4: village.adm4,
      lat: coords?.lat ?? village.lat,
      lng: coords?.lng ?? village.lng,
      description: description.trim(),
      reporterName: reporterName.trim() || 'Warga Setempat',
      photoDataUrl,
    };

    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = (await res.json()) as { report: CitizenReport };
        setReports((prev) => [data.report, ...prev]);
        setDescription('');
        setPhotoDataUrl(undefined);
        setFeedback('Laporan terkirim ke dashboard pemantauan warga BPBD MUKOMUKO - UNTUK SEMUA.');
        setIsSubmitting(false);
        return;
      }
    } catch {
      // Simpan ke antrean lokal jika sedang offline
    }

    const offlineReport: CitizenReport = {
      id: `rpt-local-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString(),
      status: 'antrean_offline',
    };

    setReports((prev) => {
      const next = [offlineReport, ...prev];
      try {
        localStorage.setItem(LOCAL_REPORTS_KEY, JSON.stringify(next.slice(0, 10)));
      } catch {
        // Ignore storage error
      }
      return next;
    });

    setDescription('');
    setPhotoDataUrl(undefined);
    setFeedback('Koneksi terputus: laporan disimpan di perangkat. Gunakan WhatsApp atau kirim ulang saat sinyal pulih.');
    setIsSubmitting(false);
  };

  const regencyBpbd =
    EMERGENCY_CONTACTS.find((c) => c.adm2 === regency.adm2 && c.whatsapp) ||
    EMERGENCY_CONTACTS.find((c) => c.adm2 === 'PROV' && c.whatsapp);

  const waReportHref = (() => {
    const wa = regencyBpbd?.whatsapp || '628117301112';
    const msg = encodeURIComponent(
      `[LAPOR CEPAT BPBD MUKOMUKO - UNTUK SEMUA]\n` +
        `Kejadian: ${hazardType}\n` +
        `Lokasi: ${village.type} ${village.name}, Kec. ${district.name}, ${regency.name} (${village.adm4})\n` +
        `Koordinat GPS: ${coords?.lat ?? village.lat}, ${coords?.lng ?? village.lng}\n` +
        `Pelapor: ${reporterName || 'Warga'}\n` +
        `Keterangan: ${description || '(Mohon tindak lanjut kondisi darurat di lokasi ini)'}`
    );
    return `https://wa.me/${wa}?text=${msg}`;
  })();

  return (
    <section aria-labelledby="report-section-title" className="space-y-5">
      <div>
        <h2 id="report-section-title" className="text-xl font-extrabold tracking-tight text-slate-900">
          Lapor Cepat Masyarakat (Crowdsourcing)
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Laporkan kejadian banjir, longsor, pohon tumbang, atau cuaca ekstrem di desa Anda secara ringkas.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Form 6 columns */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="report-hazard" className="block text-xs font-bold text-slate-700">
                Jenis Kejadian
              </label>
              <select
                id="report-hazard"
                value={hazardType}
                onChange={(e) => setHazardType(e.target.value)}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:border-orange-500 focus:outline-none"
              >
                {HAZARD_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="report-name" className="block text-xs font-bold text-slate-700">
                Nama Pelapor (Opsional)
              </label>
              <input
                id="report-name"
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                placeholder="Contoh: Budi / RT 04"
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Location & GPS box */}
          <div className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center">
            <div className="text-xs">
              <p className="font-bold text-slate-800">
                {village.type} {village.name}, Kec. {district.name}, {regency.shortName}
              </p>
              <p className="mt-0.5 font-mono text-slate-500 tabular-nums">
                GPS: {coords?.lat ?? village.lat}, {coords?.lng ?? village.lng}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCaptureGps}
              disabled={isLocating}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 shrink-0"
            >
              <LocateFixed className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
              <span>{isLocating ? 'Mengambil...' : 'Ambil GPS Akurat'}</span>
            </button>
          </div>

          <div>
            <label htmlFor="report-desc" className="block text-xs font-bold text-slate-700">
              Keterangan Kondisi Lapangan
            </label>
            <textarea
              id="report-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan tinggi genangan, akses jalan tertutup, atau kebutuhan mendesak..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none"
            />
          </div>

          {/* Photo upload */}
          <div>
            <label className="block text-xs font-bold text-slate-700">
              Foto Kondisi Lapangan (Opsional)
            </label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                <Camera className="h-4 w-4 text-orange-600" aria-hidden="true" />
                <span>{photoDataUrl ? 'Ganti Foto' : 'Unggah / Ambil Foto'}</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handlePhotoChange}
                  className="sr-only"
                />
              </label>
              {photoDataUrl && (
                <img
                  src={photoDataUrl}
                  alt="Pratinjau foto kondisi lapangan"
                  className="h-12 w-16 rounded-lg border border-slate-200 object-cover"
                />
              )}
            </div>
          </div>

          {feedback && (
            <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600 disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Laporan Warga'}</span>
            </button>

            <a
              href={waReportHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Teruskan ke WA BPBD</span>
            </a>
          </div>
        </form>

        {/* Live Community Feed 6 columns */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Pantauan Laporan Warga Terkini
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {reports.length} laporan
            </span>
          </div>

          {reports.length === 0 ? (
            <p className="py-10 text-center text-sm text-slate-500">
              Belum ada laporan kejadian di wilayah ini.
            </p>
          ) : (
            <div className="mt-2 divide-y divide-slate-100">
              {reports.map((rpt) => {
                const timeText = new Date(rpt.createdAt).toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                });
                return (
                  <article key={rpt.id} className="py-3.5 first:pt-2 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900">{rpt.hazardType}</h4>
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {timeText} WIB ·{' '}
                        {rpt.status === 'diverifikasi'
                          ? 'Terverifikasi'
                          : rpt.status === 'antrean_offline'
                            ? 'Antrean Offline'
                            : 'Terkirim'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-orange-600">
                      {rpt.villageName}, Kec. {rpt.districtName}, {rpt.regencyName}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {rpt.description}
                    </p>
                    {rpt.photoDataUrl && (
                      <img
                        src={rpt.photoDataUrl}
                        alt={`Foto ${rpt.hazardType} di ${rpt.villageName}`}
                        className="mt-2.5 h-32 w-full rounded-xl border border-slate-200 object-cover sm:w-56"
                      />
                    )}
                    <p className="mt-1.5 text-xs text-slate-500">
                      Pelapor: {rpt.reporterName}
                      {rpt.lat && rpt.lng ? ` · ${rpt.lat}, ${rpt.lng}` : ''}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
