import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-950"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 text-center">
        <WifiOff className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>
          Mode Offline Aktif — Panduan mitigasi, tas siaga, nomor darurat &amp; data cuaca terakhir tetap tersedia.
        </span>
      </div>
    </div>
  );
};
