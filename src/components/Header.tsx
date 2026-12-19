import { useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  Globe,
  Youtube,
  Menu,
  X,
  ArrowRight,
} from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData';
import { useActiveSection, useScrollProgress } from '../hooks/useMotion';

interface HeaderProps {
  onRegisterClick: (courseName?: string) => void;
}

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Header({ onRegisterClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#061A3A]/95 backdrop-blur-xl shadow-[0_12px_36px_-16px_rgba(6,26,58,0.65)] border-b border-white/10'
            : 'bg-[#061A3A]/72 backdrop-blur-md border-b border-white/8'
        }`}
      >
        {/* Slim Desktop Top Bar */}
        <div
          className={`hidden lg:block border-b border-white/10 transition-all duration-300 overflow-hidden ${
            scrolled ? 'max-h-0 opacity-0 border-transparent' : 'max-h-10 opacity-100'
          }`}
        >
          <div className="max-w-[1280px] mx-auto px-6 h-9 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-6">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#00C2FF] transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#00C2FF]" />
                <span className="tabular-nums">{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={SITE_CONFIG.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#00C2FF] transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#00C2FF]" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5 text-slate-200 whitespace-nowrap">
                <Globe className="w-3.5 h-3.5 text-[#FFB800]" />
                <span>{SITE_CONFIG.modeLabel}</span>
              </span>
              <a
                href={SITE_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#FFB800] transition-colors whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 text-[#FF6B3D]" />
                <span>{SITE_CONFIG.youtubeLabel}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center shrink-0 focus-visible:rounded-lg"
            aria-label={`${SITE_CONFIG.name} Home`}
          >
            {!logoError ? (
              <img
                src={SITE_CONFIG.logoLight}
                alt="Freedom IT Institutions logo"
                onError={() => setLogoError(true)}
                className="h-9 sm:h-10 lg:h-11 w-auto object-contain"
              />
            ) : (
              <span className="text-white font-display font-extrabold tracking-tight text-lg whitespace-nowrap">
                FREEDOM <span className="text-[#00C2FF]">IT</span>
              </span>
            )}
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  data-active={isActive ? 'true' : 'false'}
                  className={`nav-link-underline text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                onRegisterClick('WordPress Theme Customization — 100% Scholarship (Free)')
              }
              className="hidden sm:inline-flex items-center gap-2 btn-shine px-5 py-2.5 rounded-full bg-[#FFB800] text-[#061A3A] text-sm font-bold hover:bg-[#ffc629] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_24px_-8px_rgba(255,184,0,0.65)] whitespace-nowrap shrink-0 group"
            >
              <span>Register Free</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-white/8 text-white hover:bg-white/15 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2.5px] w-full bg-white/5 overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[#075BFF] via-[#00C2FF] to-[#FFB800] origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </header>

      {/* Accessible Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#061A3A]/75 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />
        <aside
          className={`absolute top-0 right-0 bottom-0 w-[86%] max-w-sm bg-[#061A3A] border-l border-white/12 shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <img
                src={SITE_CONFIG.logoLight}
                alt="Freedom IT Institutions logo"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#075BFF]/25 text-white border border-[#00C2FF]/35'
                        : 'text-slate-200 hover:bg-white/8 hover:text-white border border-transparent'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      className={`w-4 h-4 ${
                        isActive ? 'text-[#FFB800]' : 'text-slate-400'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRegisterClick(
                    'WordPress Theme Customization — 100% Scholarship (Free)'
                  );
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#FFB800] text-[#061A3A] font-bold text-sm hover:bg-[#ffc629] transition-colors"
              >
                <span>Register for Free Course</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 space-y-2.5 text-sm text-slate-300">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-2.5 hover:text-[#00C2FF]"
            >
              <Phone className="w-4 h-4 text-[#00C2FF]" />
              <span className="tabular-nums">{SITE_CONFIG.phone}</span>
            </a>
            <a
              href={SITE_CONFIG.emailHref}
              className="flex items-center gap-2.5 hover:text-[#00C2FF] break-all"
            >
              <Mail className="w-4 h-4 text-[#00C2FF] shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </a>
            <a
              href={SITE_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-[#FFB800]"
            >
              <Youtube className="w-4 h-4 text-[#FF6B3D]" />
              <span>YouTube (@MRHJewel)</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
