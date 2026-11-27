import React from 'react';
import { BookOpenCheck, CloudSun, Map, Megaphone, PhoneCall } from 'lucide-react';
import { ActiveTab } from '../types/disaster';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const TABS: Array<{ id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'cuaca', label: 'Cuaca', icon: CloudSun },
  { id: 'peta', label: 'Peta', icon: Map },
  { id: 'mitigasi', label: 'Mitigasi', icon: BookOpenCheck },
  { id: 'darurat', label: 'Darurat', icon: PhoneCall },
  { id: 'lapor', label: 'Lapor', icon: Megaphone },
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav
      aria-label="Navigasi Cepat Bawah"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden pb-safe"
    >
      <div className="grid h-14 grid-cols-5 items-center">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                active ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
