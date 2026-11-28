import { useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Check, Mail, MessageCircle, Phone } from 'lucide-react';
import { company, isPlaceholder, mailtoHref, phoneHref, whatsappHref } from '../content/company';
import { PACKAGE_IDS, type PackageId } from '../content/pricing';
import { fill, useI18n } from '../i18n';
import { useSeo } from '../components/Seo';
import { Button, PageHero, Section } from '../components/ui';
import { Reveal } from '../fx/Reveal';

type RequestType = 'keuken' | 'kast' | 'kastenwand' | 'anders';
const REQUEST_TYPES: readonly RequestType[] = ['keuken', 'kast', 'kastenwand', 'anders'];

type Values = {
  name: string;
  email: string;
  phone: string;
  postcode: string;
  type: RequestType | '';
  length: string;
  pkg: PackageId | '';
  message: string;
  consent: boolean;
};

type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d][\d\s()-]{6,}$/;
/** Dutch postcode, space optional: 2511AB / 2511 ab */
const POSTCODE_RE = /^\d{4}\s?[a-zA-Z]{2}$/;

const isRequestType = (v: string | null): v is RequestType =>
  v !== null && (REQUEST_TYPES as readonly string[]).includes(v);
const isPackageId = (v: string | null): v is PackageId =>
  v !== null && (PACKAGE_IDS as readonly string[]).includes(v);

export function Offerte() {
  useSeo('offerte');
  const { t, lang } = useI18n();
  const f = t.offerte.form;
  const uid = useId();
  const [params] = useSearchParams();
  const summaryRef = useRef<HTMLDivElement>(null);

  // Prefill from /offerte?type=keuken&pakket=signature&lengte=4 (package cards, price indicator).
  const initial = useMemo<Values>(() => {
    const type = params.get('type');
    const pkg = params.get('pakket');
    const length = params.get('lengte');
    return {
      name: '',
      email: '',
      phone: '',
      postcode: '',
      type: isRequestType(type) ? type : '',
      length: length && Number.isFinite(Number(length)) ? length.replace('.', ',') : '',
      pkg: isPackageId(pkg) ? pkg : '',
      message: '',
      consent: false,
    };
  }, [params]);

  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const emailMissing = isPlaceholder('email');
  const phoneMissing = isPlaceholder('phone');

  const set = <K extends FieldName>(key: K, value: Values[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = (v: Values): Errors => {
    const e: Errors = {};
    if (!v.name.trim()) e.name = f.errors.name;
    if (!EMAIL_RE.test(v.email.trim())) e.email = f.errors.email;
    if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = f.errors.phone;
    if (v.postcode.trim() && !POSTCODE_RE.test(v.postcode.trim())) e.postcode = f.errors.postcode;
    if (!v.type) e.type = f.errors.type;
    if (v.length.trim()) {
      const n = Number(v.length.replace(',', '.'));
      if (!Number.isFinite(n) || n < 0.5 || n > 30) e.length = f.errors.length;
    }
    if (!v.consent) e.consent = f.errors.consent;
    return e;
  };

  const typeLabel = (type: RequestType | '') => (type ? f.typeOptions[type] : f.mail.none);

  const mailHref = useMemo(() => {
    const none = f.mail.none;
    const lines = [
      f.mail.intro,
      '',
      `${f.name}: ${values.name || none}`,
      `${f.email}: ${values.email || none}`,
      `${f.phone}: ${values.phone || none}`,
      `${f.postcode}: ${values.postcode || none}`,
      `${f.type}: ${typeLabel(values.type)}`,
      `${f.length}: ${values.length || none}`,
      `${f.package}: ${values.pkg ? t.packages[values.pkg].name : f.packageUnknown}`,
      '',
      `${f.message}:`,
      values.message || none,
    ];
    return mailtoHref(fill(f.mail.subject, { type: typeLabel(values.type) }), lines.join('\n'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, lang]);

  const whatsappText = useMemo(
    () =>
      [
        fill(f.mail.subject, { type: typeLabel(values.type) }),
        `${f.name}: ${values.name || f.mail.none}`,
        `${f.postcode}: ${values.postcode || f.mail.none}`,
        values.message,
      ]
        .filter(Boolean)
        .join('\n'),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [values, lang],
  );

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSent(true);
    if (!emailMissing) window.location.href = mailHref;
  };

  const errorId = (field: FieldName) => `${uid}-${field}-error`;
  const describedBy = (field: FieldName, ...extra: string[]) =>
    [...extra, errors[field] ? errorId(field) : ''].filter(Boolean).join(' ') || undefined;

  const FieldError = ({ field }: { field: FieldName }) =>
    errors[field] ? (
      <p id={errorId(field)} className="mt-2 text-sm text-[#e9a08c]">
        {errors[field]}
      </p>
    ) : null;

  return (
    <>
      <PageHero eyebrow={t.offerte.hero.eyebrow} title={t.offerte.hero.title} lead={t.offerte.hero.lead} />

      <Section tight>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16">
          <div className="lg:col-span-7">
            {sent ? (
              <Reveal className="hm-card p-7 sm:p-10">
                <span className="grid place-items-center w-12 h-12 rounded-full border border-amber-300/60 text-amber-300">
                  <Check aria-hidden="true" className="w-5 h-5" strokeWidth={1.5} />
                </span>
                <h2 className="mt-7 font-display text-3xl md:text-4xl text-white">{f.success.title}</h2>
                <p className="mt-4 leading-relaxed text-white/70">{f.success.text}</p>
                <div className="mt-9 flex flex-col sm:flex-row flex-wrap gap-4">
                  {!emailMissing && (
                    <Button href={mailHref} arrow={false}>
                      {f.success.openMail}
                    </Button>
                  )}
                  {!phoneMissing && (
                    <Button href={whatsappHref(whatsappText)} variant="secondary" external arrow={false}>
                      {f.success.whatsapp}
                    </Button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="hm-link self-center text-[15px]"
                  >
                    {f.success.edit}
                  </button>
                </div>
              </Reveal>
            ) : (
              <Reveal>
                <h2 className="font-display text-4xl md:text-5xl text-white">{f.title}</h2>
                <p className="mt-4 text-sm text-white/55">{f.required}</p>

                {(emailMissing || phoneMissing) && (
                  <p className="mt-7 flex gap-3 border border-[#e9a08c]/40 bg-[#e9a08c]/[0.07] p-4 text-sm leading-relaxed text-[#f3c9bd]">
                    <AlertTriangle aria-hidden="true" className="mt-0.5 w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>{f.placeholderWarning}</span>
                  </p>
                )}

                <form onSubmit={onSubmit} noValidate className="mt-10 space-y-7">
                  {Object.keys(errors).length > 0 && (
                    <div
                      ref={summaryRef}
                      tabIndex={-1}
                      role="alert"
                      className="border border-[#e9a08c]/40 bg-[#e9a08c]/[0.07] p-4 text-sm text-[#f3c9bd] outline-amber-200"
                    >
                      {f.errors.summary}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7">
                    <div>
                      <label htmlFor={`${uid}-name`} className="hm-label">
                        {f.name} *
                      </label>
                      <input
                        id={`${uid}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        className="hm-input"
                        value={values.name}
                        onChange={(e) => set('name', e.target.value)}
                        aria-invalid={errors.name ? true : undefined}
                        aria-describedby={describedBy('name')}
                      />
                      <FieldError field="name" />
                    </div>

                    <div>
                      <label htmlFor={`${uid}-email`} className="hm-label">
                        {f.email} *
                      </label>
                      <input
                        id={`${uid}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className="hm-input"
                        value={values.email}
                        onChange={(e) => set('email', e.target.value)}
                        aria-invalid={errors.email ? true : undefined}
                        aria-describedby={describedBy('email')}
                      />
                      <FieldError field="email" />
                    </div>

                    <div>
                      <label htmlFor={`${uid}-phone`} className="hm-label">
                        {f.phone}
                      </label>
                      <input
                        id={`${uid}-phone`}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className="hm-input"
                        value={values.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        aria-invalid={errors.phone ? true : undefined}
                        aria-describedby={describedBy('phone')}
                      />
                      <FieldError field="phone" />
                    </div>

                    <div>
                      <label htmlFor={`${uid}-postcode`} className="hm-label">
                        {f.postcode}
                      </label>
                      <input
                        id={`${uid}-postcode`}
                        name="postcode"
                        type="text"
                        autoComplete="postal-code"
                        className="hm-input"
                        value={values.postcode}
                        onChange={(e) => set('postcode', e.target.value)}
                        aria-invalid={errors.postcode ? true : undefined}
                        aria-describedby={describedBy('postcode', `${uid}-postcode-hint`)}
                      />
                      <p id={`${uid}-postcode-hint`} className="mt-2 text-xs text-white/50">
                        {f.postcodeHint}
                      </p>
                      <FieldError field="postcode" />
                    </div>

                    <div>
                      <label htmlFor={`${uid}-type`} className="hm-label">
                        {f.type} *
                      </label>
                      <select
                        id={`${uid}-type`}
                        name="type"
                        required
                        className="hm-input"
                        value={values.type}
                        onChange={(e) => set('type', e.target.value as RequestType | '')}
                        aria-invalid={errors.type ? true : undefined}
                        aria-describedby={describedBy('type')}
                      >
                        <option value="">{f.mail.none}</option>
                        {REQUEST_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {f.typeOptions[type]}
                          </option>
                        ))}
                      </select>
                      <FieldError field="type" />
                    </div>

                    <div>
                      <label htmlFor={`${uid}-package`} className="hm-label">
                        {f.package}
                      </label>
                      <select
                        id={`${uid}-package`}
                        name="package"
                        className="hm-input"
                        value={values.pkg}
                        onChange={(e) => set('pkg', e.target.value as PackageId | '')}
                      >
                        <option value="">{f.packageUnknown}</option>
                        {PACKAGE_IDS.map((id) => (
                          <option key={id} value={id}>
                            {t.packages[id].name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-length`} className="hm-label">
                        {f.length}
                      </label>
                      <input
                        id={`${uid}-length`}
                        name="length"
                        type="text"
                        inputMode="decimal"
                        className="hm-input sm:max-w-xs"
                        value={values.length}
                        onChange={(e) => set('length', e.target.value)}
                        aria-invalid={errors.length ? true : undefined}
                        aria-describedby={describedBy('length', `${uid}-length-hint`)}
                      />
                      <p id={`${uid}-length-hint`} className="mt-2 text-xs text-white/50">
                        {f.lengthHint}
                      </p>
                      <FieldError field="length" />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor={`${uid}-message`} className="hm-label">
                        {f.message}
                      </label>
                      <textarea
                        id={`${uid}-message`}
                        name="message"
                        className="hm-input"
                        value={values.message}
                        onChange={(e) => set('message', e.target.value)}
                        aria-describedby={`${uid}-message-hint`}
                      />
                      <p id={`${uid}-message-hint`} className="mt-2 text-xs text-white/50">
                        {f.messageHint}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <label htmlFor={`${uid}-consent`} className="flex gap-4 cursor-pointer">
                      <input
                        id={`${uid}-consent`}
                        name="consent"
                        type="checkbox"
                        required
                        className="hm-check mt-0.5"
                        checked={values.consent}
                        onChange={(e) => set('consent', e.target.checked)}
                        aria-invalid={errors.consent ? true : undefined}
                        aria-describedby={describedBy('consent')}
                      />
                      <span className="text-[15px] leading-relaxed text-white/75">{f.consent} *</span>
                    </label>
                    <FieldError field="consent" />
                    <p className="mt-4 pl-10">
                      <Link to="/privacy" className="hm-link text-sm">
                        <span>{f.privacyLink}</span>
                      </Link>
                    </p>
                  </div>

                  <div className="pt-4">
                    <Button type="submit">{f.submit}</Button>
                    <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/55">{f.how}</p>
                  </div>
                </form>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.15} className="lg:col-span-5 lg:pl-8">
            <div className="lg:sticky lg:top-32">
              <h2 className="font-display text-3xl md:text-4xl text-white">{t.offerte.aside.title}</h2>
              <ol className="mt-8 space-y-5">
                {t.offerte.aside.items.map((item, i) => (
                  <li key={item} className="flex gap-5 border-b border-amber-200/15 pb-5">
                    <span aria-hidden="true" className="font-mono text-[11px] text-amber-300/80">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-relaxed text-white/70">{item}</span>
                  </li>
                ))}
              </ol>

              <h3 className="mt-12 hm-eyebrow">{t.offerte.aside.directTitle}</h3>
              <ul className="mt-6 space-y-4">
                <li>
                  {phoneMissing ? (
                    <span className="flex items-center gap-3 text-white/45">
                      <Phone aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
                      {company.phone}
                    </span>
                  ) : (
                    <a href={phoneHref()} className="flex items-center gap-3 text-white/80 hover:text-amber-100">
                      <Phone aria-hidden="true" className="w-4 h-4 text-amber-300" strokeWidth={1.5} />
                      {company.phone}
                    </a>
                  )}
                </li>
                <li>
                  {emailMissing ? (
                    <span className="flex items-center gap-3 text-white/45">
                      <Mail aria-hidden="true" className="w-4 h-4" strokeWidth={1.5} />
                      {company.email}
                    </span>
                  ) : (
                    <a href={mailtoHref()} className="flex items-center gap-3 text-white/80 hover:text-amber-100">
                      <Mail aria-hidden="true" className="w-4 h-4 text-amber-300" strokeWidth={1.5} />
                      {company.email}
                    </a>
                  )}
                </li>
                {!phoneMissing && (
                  <li>
                    <a
                      href={whatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-white/80 hover:text-amber-100"
                    >
                      <MessageCircle aria-hidden="true" className="w-4 h-4 text-amber-300" strokeWidth={1.5} />
                      {t.offerte.aside.whatsapp}
                    </a>
                  </li>
                )}
              </ul>
              <p className="mt-8 text-sm text-white/50">{t.offerte.aside.area}</p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
