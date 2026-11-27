import React from 'react';
import { ActiveTab } from '../types/disaster';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const NAV_ITEMS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'cuaca', label: 'Cuaca' },
  { id: 'peta', label: 'Peta Risiko' },
  { id: 'mitigasi', label: 'Mitigasi' },
  { id: 'darurat', label: 'Darurat' },
  { id: 'lapor', label: 'Lapor Cepat' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6 lg:h-16">
        {/* Zone 1: BPBD Mukomuko Logo + Title & Bidang */}
        <button
          type="button"
          onClick={() => onSelectTab('cuaca')}
          className="inline-flex min-w-0 items-center gap-2.5 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        >
          <img
            src="/favicon.ico"
            alt="Logo BPBD Kabupaten Mukomuko"
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.endsWith('/icon.svg')) {
                target.src = '/icon.svg';
              }
            }}
            className="h-9 w-9 rounded-lg object-contain shrink-0"
          />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[13px] font-extrabold tracking-tight text-slate-900 sm:text-base whitespace-nowrap">
              BPBD MUKOMUKO <span className="text-orange-600">- UNTUK SEMUA</span>
            </span>
            <span className="truncate text-[11px] font-semibold text-slate-500 whitespace-nowrap">
              Bidang Rehabilitasi dan Rekonstruksi
            </span>
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links (Desktop) */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
                  isActive
                    ? 'text-orange-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-orange-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (PWA Install or Emergency Report) */}
        <div className="flex items-center shrink-0">
          <PWAInstallButton onFallbackAction={() => onSelectTab('lapor')} />
        </div>
      </div>
    </header>
  );
};
