import React, { useMemo } from 'react';
import { MessageCircle, PhoneCall, ShieldAlert } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../data/disasterData';
import { District, Regency, Village } from '../types/disaster';

interface EmergencyDirectoryProps {
  regency: Regency;
  district: District;
  village: Village;
}

export const EmergencyDirectory: React.FC<EmergencyDirectoryProps> = ({
  regency,
  district,
  village,
}) => {
  const { localContacts, provContacts } = useMemo(() => {
    const local = EMERGENCY_CONTACTS.filter((c) => c.adm2 === regency.adm2);
    const prov = EMERGENCY_CONTACTS.filter((c) => c.adm2 === 'PROV');
    return { localContacts: local, provContacts: prov };
  }, [regency.adm2]);

  const buildWaLink = (waNumber: string, agency: string) => {
    const text = encodeURIComponent(
      `Halo ${agency}, saya warga dari ${village.type} ${village.name}, Kec. ${district.name}, ${regency.name} (Kode ${village.adm4}) ingin melaporkan/meminta bantuan kondisi darurat.`
    );
    return `https://wa.me/${waNumber}?text=${text}`;
  };

  return (
    <section aria-labelledby="emergency-section-title" className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="emergency-section-title" className="text-xl font-extrabold tracking-tight text-slate-900">
            Direktori Kontak Darurat Cepat
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Panggil cepat atau kirim WhatsApp langsung ke BPBD, Basarnas, PMI, dan faskes sesuai wilayah {regency.name}.
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-500">
          Tersedia Offline · Siaga 24 Jam
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Local Regency Contacts */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Posko &amp; Faskes {regency.name}
            </h3>
            <span className="font-mono text-xs font-semibold text-orange-600">
              Kode {regency.adm2}
            </span>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {localContacts.map((contact) => (
              <div key={contact.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-orange-600">
                    {contact.category} · {contact.available24h ? '24 Jam' : 'Jam Kerja'}
                  </p>
                  <p className="text-sm font-bold text-slate-900">{contact.agency}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{contact.address}</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                    Telp: {contact.phone}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800 whitespace-nowrap"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Telepon</span>
                  </a>
                  {contact.whatsapp && (
                    <a
                      href={buildWaLink(contact.whatsapp, contact.agency)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Province & National Contacts */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">
              Pusdalops Provinsi Bengkulu &amp; Nasional
            </h3>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              Prioritas Darurat
            </span>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {provContacts.map((contact) => (
              <div key={contact.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">
                    {contact.category} · Siaga 24 Jam
                  </p>
                  <p className="text-sm font-bold text-slate-900">{contact.agency}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{contact.address}</p>
                  <p className="mt-0.5 font-mono text-xs font-semibold text-slate-700 tabular-nums">
                    Telp: {contact.phone}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-orange-600 whitespace-nowrap"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Panggil {contact.phone}</span>
                  </a>
                  {contact.whatsapp && (
                    <a
                      href={buildWaLink(contact.whatsapp, contact.agency)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
