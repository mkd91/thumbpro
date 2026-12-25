import React, { useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { cn } from './UI';
import { useLanguage } from '../context/LanguageContext';
import { MAX_IMAGES, readImage } from '../lib/attachments';

// Pole wiadomości z obrazami: można je wybrać, przeciągnąć albo wkleić (Ctrl+V)
const MessageBox = ({ id, value, onChange, images, setImages, canAttach, placeholder, className }) => {
  const c = useLanguage().t.contact.form;
  const [isOver, setIsOver] = useState(false);
  const [isBroken, setIsBroken] = useState(false);

  const add = async (files) => {
    const read = await Promise.all([...files].slice(0, MAX_IMAGES - images.length).map(readImage));
    setIsBroken(read.includes(null));
    setImages((current) => [...new Set([...current, ...read.filter(Boolean)])].slice(0, MAX_IMAGES));
  };

  const onPaste = (e) => {
    const { files, types } = e.clipboardData;
    // Tekst z Worda czy Excela ma w schowku także obrazek: wtedy wklejamy tylko tekst
    if (!canAttach || !files.length || types.includes('text/plain')) return;
    e.preventDefault();
    add(files);
  };

  const onDragOver = (e) => {
    if (!canAttach || !e.dataTransfer.types.includes('Files')) return;
    e.preventDefault();
    setIsOver(true);
  };

  const onDrop = (e) => {
    if (!canAttach || !e.dataTransfer.files.length) return;
    e.preventDefault();
    setIsOver(false);
    add(e.dataTransfer.files);
  };

  return (
    <>
      <div
        data-attach={canAttach || undefined}
        onDragOver={onDragOver}
        onDragLeave={() => setIsOver(false)}
        onDrop={onDrop}
        className={cn(className, "p-0", isOver && "border-signal/60")}
      >
        <textarea
          id={id}
          name="message"
          required
          rows={4}
          value={value}
          onChange={onChange}
          onPaste={onPaste}
          placeholder={placeholder}
          className="block w-full resize-none bg-transparent px-4 py-3.5 text-paper outline-none placeholder:text-paper-mute"
        />
        {canAttach && (
          <div className="flex flex-wrap items-center gap-2 px-2.5 pb-2.5">
            {images.map((src, i) => (
              <span key={src} className="relative">
                <img src={src} alt="" className="h-[54px] w-24 rounded-[9px] object-cover" />
                <button
                  type="button"
                  onClick={() => setImages(images.filter((image) => image !== src))}
                  aria-label={`${c.removeImage} ${i + 1}`}
                  className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white transition-colors duration-300 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <X size={14} />
                </button>
              </span>
            ))}
            {images.length < MAX_IMAGES && (
              <label className="flex h-10 cursor-pointer items-center gap-2 rounded-[10px] px-3 text-sm font-medium text-paper-dim transition-colors duration-300 hover:bg-paper/[0.06] hover:text-paper has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal">
                <ImagePlus size={18} />
                {c.images}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    add(e.target.files);
                    e.target.value = ''; // ten sam plik można wybrać jeszcze raz
                  }}
                  className="sr-only"
                />
              </label>
            )}
          </div>
        )}
      </div>
      {isBroken && <p role="alert" className="mt-2 text-sm text-paper-dim">{c.badImage}</p>}
    </>
  );
};

export default MessageBox;
