import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Dawn, Roll, Rule, Section, SectionTitle, cn } from '../components/UI';
import CallFields from '../components/CallFields';
import { callUrl } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { sendContact } from '../lib/contact';

const Field = ({ label, optional, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-medium text-paper">
      {label} {optional && <span className="font-normal text-paper-mute">({optional})</span>}
    </span>
    {children}
  </label>
);

const inputClass =
  "w-full rounded-[14px] border border-transparent bg-ink-800 px-4 py-3.5 text-paper outline-none transition duration-300 placeholder:text-paper-mute focus:border-signal/60 focus:bg-ink-900 focus:shadow-[0_0_0_4px_rgb(var(--signal)/0.12)]";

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
    <Section id="contacto" rule={false}>
      <Dawn className="top-0" />
      <Rule className="rule-dawn top-10 md:top-12" />
      <Rule className="rule-dawn bottom-[calc(2.5rem+var(--m))] top-auto md:bottom-[calc(3rem+var(--m))]" />
      <span id="llamada" aria-hidden="true" className="absolute top-0" />
      <div className="container-site">
        <SectionTitle>{c.title}</SectionTitle>

        <div data-reveal style={{ '--d': '80ms' }} className="card mx-auto max-w-[640px] p-4 sm:p-6 md:p-8">
          <div role="tablist" className="relative mb-6 grid grid-cols-2 rounded-full bg-ink-800 p-1 md:mb-7">
            <span
              aria-hidden="true"
              className={cn("absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink-900 shadow-soft transition-transform duration-500 ease-out dark:bg-ink-700", isCall && "translate-x-full")}
            />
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
                  "relative h-11 whitespace-nowrap rounded-full px-2 text-sm font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal sm:text-[15px]",
                  mode === key ? "text-paper" : "text-paper-dim hover:text-paper"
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
                <Roll>{c.call.book}</Roll>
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
                      className={cn(inputClass, "block resize-none")}
                    />
                  </Field>
                )}

                {/* Pułapka na boty: człowiek tego pola nie widzi */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.trap} onChange={update('trap')} className="hidden" />

                <button type="submit" disabled={status === 'sending'} className="btn-primary group h-14 w-full text-base">
                  {status === 'sending' ? c.form.sending : <Roll>{isCall ? c.call.btn : c.form.btn}</Roll>}
                  {status !== 'sending' && <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />}
                </button>

                {feedback && (
                  <p
                    role="status"
                    className={cn(
                      "rounded-[14px] px-4 py-3 text-center text-sm font-medium",
                      status === 'success' ? "bg-signal-soft/[0.16] text-paper" : "border border-signal/60 text-paper"
                    )}
                  >
                    {feedback}
                  </p>
                )}

                <p className="text-balance text-center text-xs leading-relaxed text-paper-mute">{c.disclaimer}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
