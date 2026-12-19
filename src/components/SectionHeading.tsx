import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClasses =
    align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses} ${className}`}>
      <Reveal variant="scale" delay={0}>
        <span
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full mb-4 ${
            isDark
              ? 'bg-white/10 text-[#00C2FF] border border-white/15'
              : 'bg-[#075BFF]/8 text-[#075BFF] border border-[#075BFF]/15'
          }`}
        >
          {eyebrow}
        </span>
      </Reveal>

      <Reveal variant="fade-up" delay={90}>
        <h2
          className={`text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.15] tracking-tight ${
            isDark ? 'text-white' : 'text-[#10213D]'
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal variant="fade-up" delay={170}>
          <p
            className={`mt-4 text-base sm:text-[17px] leading-relaxed max-w-2xl ${
              isDark ? 'text-slate-300' : 'text-[#5B6B82]'
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
