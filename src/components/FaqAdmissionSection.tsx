import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Globe,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  COURSE_SELECT_OPTIONS,
  FAQS,
  SITE_CONFIG,
  type FaqItemData,
} from '../data/siteData';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';

interface FaqItemProps {
  item: FaqItemData;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

export function FAQItem({ item, isOpen, onToggle, index }: FaqItemProps) {
  return (
    <Reveal variant="fade-up" delay={index * 55}>
      <div
        className={`rounded-2xl border transition-all duration-250 overflow-hidden ${
          isOpen
            ? 'bg-white border-[#075BFF]/30 shadow-[0_14px_30px_-18px_rgba(7,91,255,0.22)]'
            : 'bg-white border-[#10213D]/8 hover:border-[#075BFF]/20'
        }`}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${item.id}`}
          id={`faq-trigger-${item.id}`}
          className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
        >
          <span className="font-display font-bold text-sm sm:text-[15px] text-[#10213D] leading-snug">
            {item.question}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
              isOpen
                ? 'bg-[#075BFF] text-white rotate-180'
                : 'bg-[#F6F9FF] text-[#10213D]'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        <div
          id={`faq-panel-${item.id}`}
          role="region"
          aria-labelledby={`faq-trigger-${item.id}`}
          data-open={isOpen ? 'true' : 'false'}
          className="accordion-content"
        >
          <div className="accordion-inner">
            <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#5B6B82] leading-relaxed border-t border-slate-100/80">
              <p className="pt-3">{item.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

interface AdmissionFormProps {
  preselectedCourse: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  skillLevel: string;
  message: string;
  consent: boolean;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function AdmissionForm({ preselectedCourse }: AdmissionFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    course: preselectedCourse || COURSE_SELECT_OPTIONS[0],
    skillLevel: 'Beginner',
    message: '',
    consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedCourse) {
      const matched =
        COURSE_SELECT_OPTIONS.find((opt) =>
          opt.toLowerCase().includes(preselectedCourse.toLowerCase().slice(0, 22))
        ) || preselectedCourse;
      setValues((prev) => ({ ...prev, course: matched }));
    }
  }, [preselectedCourse]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = values.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.length < 8) {
      next.phone = 'Please enter a valid mobile or WhatsApp number.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.course) {
      next.course = 'Please select a course.';
    }
    if (!values.consent) {
      next.consent = 'Please agree to be contacted regarding your admission inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedback('Please review the highlighted fields and try again.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    /**
     * PHP_FORM_INTEGRATION_POINT:
     * Replace this front-end simulation with a real fetch() POST request to your PHP handler,
     * e.g. `fetch('/process-admission.php', { method: 'POST', body: formData })`.
     * Server-side PHP should sanitize inputs, verify CSRF token, store/email inquiry, and return JSON.
     */
    window.setTimeout(() => {
      setStatus('success');
      setFeedback(
        `Thank you, ${values.fullName.trim()}. Your registration details for "${values.course}" passed front-end validation. (Demo mode — connect /process-admission.php to save real submissions.)`
      );
      setValues({
        fullName: '',
        phone: '',
        email: '',
        course: COURSE_SELECT_OPTIONS[0],
        skillLevel: 'Beginner',
        message: '',
        consent: false,
      });
    }, 900);
  };

  return (
    <div
      id="admission"
      className="scroll-mt-24 rounded-3xl bg-white border border-[#10213D]/10 p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(6,26,58,0.18)]"
    >
      <Reveal variant="fade-up" delay={0}>
        <div className="mb-6">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#075BFF] mb-2">
            Admission Form
          </span>
          <h3 className="font-display font-bold text-2xl text-[#10213D] leading-tight">
            Register for Your Course
          </h3>
          <p className="mt-1.5 text-sm text-[#5B6B82]">
            Front-end validation demo — ready to connect to your PHP form handler.
          </p>
        </div>
      </Reveal>

      {status === 'success' && (
        <div
          role="status"
          className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Registration Received (Demo Preview)</p>
            <p className="mt-1 text-emerald-800 leading-relaxed">{feedback}</p>
          </div>
        </div>
      )}

      {status === 'error' && feedback && (
        <div
          role="alert"
          className="mb-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <p className="font-medium">{feedback}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        action="#php-handler-placeholder"
        method="POST"
        className="space-y-4"
      >
        <Reveal variant="fade-up" delay={60}>
          <div>
            <label
              htmlFor="admission-full-name"
              className="block text-xs font-bold text-[#10213D] mb-1.5"
            >
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="admission-full-name"
              name="full_name"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => {
                setValues((p) => ({ ...p, fullName: e.target.value }));
                if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
              }}
              placeholder="Enter your full name"
              className={`w-full h-12 px-4 rounded-xl bg-[#F6F9FF] border text-sm text-[#10213D] placeholder:text-[#5B6B82]/75 outline-none transition-all focus:bg-white focus:ring-2 ${
                errors.fullName
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                  : 'border-[#10213D]/12 focus:border-[#075BFF] focus:ring-[#075BFF]/18'
              }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-600 font-medium">{errors.fullName}</p>
            )}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Reveal variant="fade-up" delay={110}>
            <div>
              <label
                htmlFor="admission-phone"
                className="block text-xs font-bold text-[#10213D] mb-1.5"
              >
                Mobile / WhatsApp <span className="text-rose-500">*</span>
              </label>
              <input
                id="admission-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => {
                  setValues((p) => ({ ...p, phone: e.target.value }));
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
                placeholder="+880 1XXX-XXXXXX"
                className={`w-full h-12 px-4 rounded-xl bg-[#F6F9FF] border text-sm text-[#10213D] placeholder:text-[#5B6B82]/75 outline-none transition-all focus:bg-white focus:ring-2 ${
                  errors.phone
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-[#10213D]/12 focus:border-[#075BFF] focus:ring-[#075BFF]/18'
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.phone}</p>
              )}
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={150}>
            <div>
              <label
                htmlFor="admission-email"
                className="block text-xs font-bold text-[#10213D] mb-1.5"
              >
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="admission-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => {
                  setValues((p) => ({ ...p, email: e.target.value }));
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="you@example.com"
                className={`w-full h-12 px-4 rounded-xl bg-[#F6F9FF] border text-sm text-[#10213D] placeholder:text-[#5B6B82]/75 outline-none transition-all focus:bg-white focus:ring-2 ${
                  errors.email
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                    : 'border-[#10213D]/12 focus:border-[#075BFF] focus:ring-[#075BFF]/18'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-600 font-medium">{errors.email}</p>
              )}
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Reveal variant="fade-up" delay={190}>
            <div>
              <label
                htmlFor="admission-course"
                className="block text-xs font-bold text-[#10213D] mb-1.5"
              >
                Select Course <span className="text-rose-500">*</span>
              </label>
              <select
                id="admission-course"
                name="course"
                value={values.course}
                onChange={(e) =>
                  setValues((p) => ({ ...p, course: e.target.value }))
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#F6F9FF] border border-[#10213D]/12 text-sm text-[#10213D] outline-none transition-all focus:bg-white focus:border-[#075BFF] focus:ring-2 focus:ring-[#075BFF]/18"
              >
                {COURSE_SELECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </Reveal>

          <Reveal variant="fade-up" delay={230}>
            <div>
              <label
                htmlFor="admission-skill"
                className="block text-xs font-bold text-[#10213D] mb-1.5"
              >
                Current Skill Level
              </label>
              <select
                id="admission-skill"
                name="skill_level"
                value={values.skillLevel}
                onChange={(e) =>
                  setValues((p) => ({ ...p, skillLevel: e.target.value }))
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#F6F9FF] border border-[#10213D]/12 text-sm text-[#10213D] outline-none transition-all focus:bg-white focus:border-[#075BFF] focus:ring-2 focus:ring-[#075BFF]/18"
              >
                <option value="Beginner">Beginner (No prior experience)</option>
                <option value="Basic HTML/CSS">Basic HTML & CSS</option>
                <option value="WordPress Basics">WordPress Basics</option>
                <option value="Intermediate">Intermediate</option>
              </select>
            </div>
          </Reveal>
        </div>

        <Reveal variant="fade-up" delay={270}>
          <div>
            <label
              htmlFor="admission-message"
              className="block text-xs font-bold text-[#10213D] mb-1.5"
            >
              Message / Learning Goal
            </label>
            <textarea
              id="admission-message"
              name="message"
              rows={3}
              value={values.message}
              onChange={(e) =>
                setValues((p) => ({ ...p, message: e.target.value }))
              }
              placeholder="Tell us what you want to learn or achieve..."
              className="w-full p-4 rounded-xl bg-[#F6F9FF] border border-[#10213D]/12 text-sm text-[#10213D] placeholder:text-[#5B6B82]/75 outline-none transition-all focus:bg-white focus:border-[#075BFF] focus:ring-2 focus:ring-[#075BFF]/18 resize-none"
            />
          </div>
        </Reveal>

        <Reveal variant="fade-up" delay={310}>
          <div>
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                name="consent"
                checked={values.consent}
                onChange={(e) => {
                  setValues((p) => ({ ...p, consent: e.target.checked }));
                  if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }));
                }}
                className="mt-1 w-4 h-4 rounded border-slate-300 text-[#075BFF] focus:ring-[#075BFF]"
              />
              <span className="text-xs text-[#5B6B82] leading-relaxed">
                I agree to receive course and class-schedule information from{' '}
                {SITE_CONFIG.name} regarding this inquiry.
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1 text-xs text-rose-600 font-medium">{errors.consent}</p>
            )}
          </div>
        </Reveal>

        <Reveal variant="fade-up" delay={350}>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="btn-shine w-full h-13 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFB800] text-[#061A3A] font-bold text-sm sm:text-[15px] hover:bg-[#ffc629] disabled:opacity-75 transition-all duration-200 shadow-[0_12px_28px_-10px_rgba(255,184,0,0.65)]"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Registration...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Registration</span>
              </>
            )}
          </button>
        </Reveal>
      </form>
    </div>
  );
}

interface FaqAdmissionSectionProps {
  preselectedCourse: string;
}

export function FaqAdmissionSection({
  preselectedCourse,
}: FaqAdmissionSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="relative py-20 lg:py-28 bg-[#F6F9FF] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ & Admission"
          title="Questions & Course Registration"
          description="Find quick answers below or submit your details to get started with Freedom IT Institutions."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: FAQ Accordion + Contact Cards */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              {FAQS.map((item, idx) => (
                <FAQItem
                  key={item.id}
                  item={item}
                  index={idx}
                  isOpen={openFaqId === item.id}
                  onToggle={() =>
                    setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                  }
                />
              ))}
            </div>

            {/* Contact Info Cards */}
            <div id="contact" className="scroll-mt-28 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Reveal variant="fade-up" delay={100}>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-3.5 p-5 rounded-2xl bg-white border border-[#10213D]/8 hover:border-[#075BFF]/30 hover:shadow-md transition-all h-full"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#075BFF]/10 text-[#075BFF] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#5B6B82]">Phone</p>
                    <p className="mt-0.5 text-sm font-bold text-[#10213D] tabular-nums">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>
              </Reveal>

              <Reveal variant="fade-up" delay={160}>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="flex items-start gap-3.5 p-5 rounded-2xl bg-white border border-[#10213D]/8 hover:border-[#075BFF]/30 hover:shadow-md transition-all h-full"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#00C2FF]/14 text-[#007ea8] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#5B6B82]">Email</p>
                    <p className="mt-0.5 text-sm font-bold text-[#10213D] break-all">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>
              </Reveal>

              <Reveal variant="fade-up" delay={220} className="sm:col-span-2">
                <div className="flex items-start gap-3.5 p-5 rounded-2xl bg-[#061A3A] text-white">
                  <span className="w-10 h-10 rounded-xl bg-white/12 text-[#FFB800] flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#00C2FF]">Location</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {SITE_CONFIG.locationNote}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Column: Admission Form */}
          <div className="lg:col-span-6">
            <AdmissionForm preselectedCourse={preselectedCourse} />
          </div>
        </div>
      </div>
    </section>
  );
}
