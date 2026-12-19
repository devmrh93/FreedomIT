import { Phone, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface MobileStickyBarProps {
  onRegisterClick: (courseName?: string) => void;
}

export function MobileStickyBar({ onRegisterClick }: MobileStickyBarProps) {
  return (
    <div
      role="region"
      aria-label="Quick actions"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#061A3A]/96 backdrop-blur-xl border-t border-white/12 px-3 py-2.5 shadow-[0_-8px_30px_-10px_rgba(6,26,58,0.6)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <button
          type="button"
          onClick={() =>
            onRegisterClick('WordPress Theme Customization — 100% Scholarship (Free)')
          }
          className="inline-flex items-center justify-center gap-1.5 h-11 rounded-full bg-[#FFB800] text-[#061A3A] text-sm font-bold active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <span>Register Free</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href={SITE_CONFIG.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 h-11 rounded-full bg-white/10 text-white border border-white/20 text-sm font-semibold active:scale-[0.98] transition-transform whitespace-nowrap"
        >
          <Phone className="w-4 h-4 text-[#00C2FF]" />
          <span>Call Now</span>
        </a>
      </div>
    </div>
  );
}
