import React, { useState } from 'react';
import { cn } from './UI';
import { useLanguage } from '../context/LanguageContext';

const DAYS_AHEAD = 7;

const upcomingDays = () =>
  Array.from({ length: DAYS_AHEAD }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() + i + 1);
    return day;
  });

const format = (date, locale, options) => new Intl.DateTimeFormat(locale, options).format(date);

const Choice = ({ checked, onChange, label, className, children }) => (
  <label className="cursor-pointer">
    <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} className="peer sr-only" />
    <span
      className={cn(
        "flex h-full items-center justify-center rounded-lg border border-ink-700 bg-ink text-center text-paper-dim transition-colors",
        "hover:border-paper-mute peer-checked:border-signal peer-checked:bg-signal peer-checked:text-night",
        "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal",
        className
      )}
    >
      {children}
    </span>
  </label>
);

// Dni i pory dnia, które pasują klientowi (można zaznaczyć kilka albo nic)
const CallFields = ({ value, onChange }) => {
  const { language, t } = useLanguage();
  const [days] = useState(upcomingDays);
  const c = t.contact.call;

  const toggle = (field, item) => () => {
    const selected = value[field];
    onChange({ ...value, [field]: selected.includes(item) ? selected.filter((x) => x !== item) : [...selected, item] });
  };

  return (
    <>
      <fieldset>
        <legend className="mb-2 text-sm text-paper-dim">{c.days}</legend>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {days.map((day) => {
            const key = day.toDateString();
            return (
              <Choice
                key={key}
                checked={value.days.includes(key)}
                onChange={toggle('days', key)}
                label={format(day, language, { weekday: 'long', day: 'numeric', month: 'long' })}
                className="flex-col py-2.5"
              >
                <span className="text-xs">{format(day, language, { weekday: 'short' }).replace('.', '')}</span>
                <span className="text-lg font-semibold tabular-nums leading-tight">{day.getDate()}</span>
              </Choice>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm text-paper-dim">
          {c.time} <span className="text-paper-mute">({c.localTime})</span>
        </legend>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {c.slots.map((slot, i) => (
            <Choice key={slot} checked={value.slots.includes(i)} onChange={toggle('slots', i)} className="px-2 py-3 text-sm font-medium leading-tight">
              {slot}
            </Choice>
          ))}
        </div>
      </fieldset>
    </>
  );
};

export default CallFields;
