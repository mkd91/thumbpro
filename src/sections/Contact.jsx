import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Section, cn } from '../components/UI';
import { Note, Scribble } from '../components/Hand';
import { useLanguage } from '../context/LanguageContext';

const FORMSPREE_URL = "https://formspree.io/f/mykneodl";

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm text-paper-dim">{label}</span>
    {children}
  </label>
);

const inputClass =
  "w-full rounded-lg border border-ink-700 bg-ink px-4 py-3.5 text-paper placeholder:text-paper-mute outline-none transition-colors focus:border-paper";

const Contact = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | connError
  const messageRef = useRef(null);

  // Wybór planu w cenniku wypełnia wiadomość
  useEffect(() => {
    const onSelect = (e) => {
      setForm((prev) => ({ ...prev, message: t.contact.form.prefill(e.detail) }));
      setStatus('idle');
      setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener('selectPackage', onSelect);
    return () => window.removeEventListener('selectPackage', onSelect);
  }, [t]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setStatus('success');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('connError');
    }
  };

  const feedback = {
    success: t.contact.form.success,
    error: t.contact.form.error,
    connError: t.contact.form.connError,
  }[status];

  return (
    <Section id="contacto" className="border-t border-ink-700">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-5">
          <p className="eyebrow mb-5">{t.contact.eyebrow}</p>
          <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">{t.contact.title}</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-paper-dim">{t.contact.desc}</p>

          <ul className="mt-10 space-y-3">
            {t.contact.checklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-paper/90">
                <Check size={16} className="text-signal" />
                {item}
              </li>
            ))}
          </ul>

          <div data-reveal="draw" style={{ '--d': '300ms' }} className="mt-12 hidden lg:flex items-center gap-2 -rotate-3">
            <Note>{t.contact.note}</Note>
            <Scribble shape="arrow" className="h-16 w-20 -scale-x-100 -rotate-45" />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          data-reveal
          style={{ '--d': '120ms' }}
          className="lg:col-span-6 lg:col-start-7 rounded-xl bg-ink-900 p-6 md:p-10 space-y-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={t.contact.form.name}>
              <input
                name="name"
                required
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
                placeholder={t.contact.form.namePlaceholder}
                className={inputClass}
              />
            </Field>
            <Field label={t.contact.form.email}>
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                placeholder={t.contact.form.emailPlaceholder}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label={t.contact.form.message}>
            <textarea
              ref={messageRef}
              name="message"
              required
              rows={6}
              value={form.message}
              onChange={update('message')}
              placeholder={t.contact.form.messagePlaceholder}
              className={cn(inputClass, "resize-none")}
            />
          </Field>

          <button type="submit" disabled={status === 'sending'} className="btn-primary w-full h-14 text-base group">
            {status === 'sending' ? t.contact.form.sending : t.contact.form.btn}
            {status !== 'sending' && <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />}
          </button>

          {feedback && (
            <p
              role="status"
              className={cn(
                "rounded-lg px-4 py-3 text-sm",
                status === 'success' ? "bg-paper text-ink" : "border border-signal/50 text-signal"
              )}
            >
              {feedback}
            </p>
          )}

          <p className="text-xs text-paper-mute">{t.contact.disclaimer}</p>
        </form>
      </div>
    </Section>
  );
};

export default Contact;
