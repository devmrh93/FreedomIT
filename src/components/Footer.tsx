import { useState, type FormEvent } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  Globe,
  Mail,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { COURSES, NAV_LINKS, SITE_CONFIG } from '../data/siteData';

export function Footer() {
  const [logoError, setLogoError] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNewsletter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#061A3A] text-slate-300 pt-16 pb-24 lg:pb-10 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 bg-grid-dark opacity-30 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-block"
            >
              {!logoError ? (
                <img
                  src={SITE_CONFIG.logoLight}
                  alt="Freedom IT Institutions logo"
                  onError={() => setLogoError(true)}
                  className="h-11 w-auto object-contain"
                />
              ) : (
                <span className="font-display font-extrabold text-xl text-white">
                  FREEDOM <span className="text-[#00C2FF]">IT</span>
                </span>
              )}
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {SITE_CONFIG.tagline}. Practical online training in web design,
              WordPress theme customization, and freelancing — built around a
              supportive student community.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Freedom IT Institutions on YouTube"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 border border-white/15 text-xs font-semibold text-white hover:bg-[#FF6B3D] hover:border-[#FF6B3D] transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span>YouTube (@MRHJewel)</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-[#00C2FF] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Courses Anchor Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
              Popular Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COURSES.slice(0, 5).map((course) => (
                <li key={course.id}>
                  <a
                    href="#courses"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('courses');
                    }}
                    className="hover:text-[#FFB800] transition-colors leading-snug block"
                  >
                    {course.title.split(' — ')[0]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider mb-4">
                Contact Us
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 hover:text-[#00C2FF] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#00C2FF] shrink-0" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="inline-flex items-start gap-2 hover:text-[#00C2FF] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#00C2FF] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2 text-slate-300">
                  <Globe className="w-4 h-4 text-[#FFB800] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.modeLabel}</span>
                </li>
              </ul>
            </div>

            {/* Newsletter UI (Front-end only) */}
            <div>
              <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider mb-2">
                Updates Newsletter
              </h4>
              {subscribed ? (
                <p className="text-xs text-emerald-300 inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Subscribed in demo preview.
                </p>
              ) : (
                <form onSubmit={handleNewsletter} noValidate className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Your email address"
                      aria-label="Newsletter email address"
                      className="flex-1 min-w-0 h-10 px-3.5 rounded-xl bg-white/8 border border-white/15 text-xs text-white placeholder:text-slate-400 outline-none focus:border-[#00C2FF]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="w-10 h-10 rounded-xl bg-[#FFB800] text-[#061A3A] flex items-center justify-center hover:bg-[#ffc629] transition-colors shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  {error && <p className="text-[11px] text-rose-300">{error}</p>}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/8 hover:bg-white/15 text-white border border-white/15 font-semibold transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#00C2FF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
