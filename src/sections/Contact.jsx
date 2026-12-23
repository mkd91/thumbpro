import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Section, cn } from '../components/UI';
import CallFields from '../components/CallFields';
import { Note, Scribble } from '../components/Hand';
import { callUrl } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { sendContact } from '../lib/contact';

const Field = ({ label, optional, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm text-paper-dim">
      {label} {optional && <span className="text-paper-mute">({optional})</span>}
    </span>
    {children}
  </label>
);

const inputClass =
  "w-full rounded-lg border border-ink-700 bg-ink px-4 py-3.5 text-paper placeholder:text-paper-mute outline-none transition-colors focus:border-paper";

const EMPTY = { name: '', email: '', message: '', trap: '', call: { days: [], slots: [], topic: '' } };
const MODES = ['message', 'call'];

const Contact = () => {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState('message');
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error | connError
  const messageRef = useRef(null);
  const c = t.contact;

  const switchMode = (next) => {
    setMode(next);
    setStatus('idle');
  };

  // Link #llamada (z menu, cennika albo wklejony gdziekolwiek) otwiera od razu zakładkę rozmowy
  useEffect(() => {
    const onHash = () => window.location.hash === '#llamada' && switchMode('call');
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Wybór planu w cenniku wypełnia wiadomość
  useEffect(() => {
    const onSelect = (e) => {
      switchMode('message');
      setForm((prev) => ({ ...prev, message: c.form.prefill(e.detail) }));
      setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 600);
    };
    window.addEventListener('selectPackage', onSelect);
    return () => window.removeEventListener('selectPackage', onSelect);
  }, [c]);

  const onTab = (next) => {
    switchMode(next);
    // Bez tego ponowne kliknięcie w link #llamada nic by nie zmieniło
    if (window.location.hash) window.history.replaceState(null, '', window.location.pathname);
  };

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const result = await sendContact({ mode, ...form, language });
    setStatus(result);
    if (result === 'success') setForm(EMPTY);
  };

  const feedback = {
    success: mode === 'call' ? c.call.success : c.form.success,
    error: c.form.error,
    connError: c.form.connError,
  }[status];

  const isCall = mode === 'call';
  const booksOnline = isCall && callUrl;

  return (
    <Section id="contacto" className="relative border-t border-ink-700">
      <span id="llamada" aria-hidden="true" className="absolute top-0" />
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div data-reveal className="lg:col-span-5">
          <h2 className="display text-[clamp(2.25rem,5vw,4.25rem)]">{c.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper-dim">{c.desc}</p>

          <div data-reveal="draw" style={{ '--d': '300ms' }} className="mt-12 hidden lg:flex items-center gap-2 -rotate-3">
            <Note>{c.note}</Note>
            <Scribble shape="arrow" className="h-16 w-20 -scale-x-100 -rotate-45" />
          </div>
        </div>

        <div data-reveal style={{ '--d': '80ms' }} className="self-start rounded-[20px] border border-ink-700 bg-ink-900 p-5 md:p-8 lg:col-span-6 lg:col-start-7">
          <div role="tablist" className="mb-7 grid grid-cols-2 rounded-full border border-ink-700 bg-ink p-1">
            {MODES.map((key) => (
              <button
                key={key}
                role="tab"
                type="button"
                id={`tab-${key}`}
                aria-selected={mode === key}
                aria-controls="contact-panel"
                onClick={() => onTab(key)}
                className={cn(
                  "h-11 whitespace-nowrap rounded-full px-2 text-sm font-semibold sm:text-[15px] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal",
                  mode === key ? "bg-paper text-ink" : "text-paper-dim hover:text-paper"
                )}
              >
                {c.tabs[key]}
              </button>
            ))}
          </div>

          <div role="tabpanel" id="contact-panel" aria-labelledby={`tab-${mode}`}>
            {booksOnline ? (
              <a href={callUrl} target="_blank" rel="noopener noreferrer" className="btn-primary h-14 w-full text-base">
                <CalendarDays size={18} />
                {c.call.book}
              </a>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={c.form.name}>
                    <input
                      name="name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder={c.form.namePlaceholder}
                      className={inputClass}
                    />
                  </Field>
                  <Field label={c.form.email}>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder={c.form.emailPlaceholder}
                      className={inputClass}
                    />
                  </Field>
                </div>

                {isCall ? (
                  <>
                    <CallFields value={form.call} onChange={(call) => setForm({ ...form, call })} />
                    <Field label={c.call.topic} optional={c.call.optional}>
                      <input
                        name="topic"
                        value={form.call.topic}
                        onChange={(e) => setForm({ ...form, call: { ...form.call, topic: e.target.value } })}
                        placeholder={c.call.topicPlaceholder}
                        className={inputClass}
                      />
                    </Field>
                  </>
                ) : (
                  <Field label={c.form.message}>
                    <textarea
                      ref={messageRef}
                      name="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={update('message')}
                      placeholder={c.form.messagePlaceholder}
                      className={cn(inputClass, "resize-none")}
                    />
                  </Field>
                )}

                {/* Pułapka na boty: człowiek tego pola nie widzi */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.trap} onChange={update('trap')} className="hidden" />

                <button type="submit" disabled={status === 'sending'} className="btn-primary group h-14 w-full text-base">
                  {status === 'sending' ? c.form.sending : isCall ? c.call.btn : c.form.btn}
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

                <p className="text-xs text-paper-mute">{c.disclaimer}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
