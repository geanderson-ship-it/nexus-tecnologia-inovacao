'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGUAGES } from '@/lib/i18n';
import { useLocale } from '@/components/locale-provider';

export function LanguageSelector() {
  const { locale, setLocale, dict } = useLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative" translate="no">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={dict.nav.changeLang}
        aria-expanded={open}
        className="flex items-center gap-2 px-2.5 h-10 rounded-lg border border-amber-500/40 bg-black/70 hover:bg-amber-500/15 hover:border-amber-400 transition-colors text-white"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://flagcdn.com/w20/${current.flag}.png`}
          width={20}
          height={15}
          alt={current.short}
          className="rounded-sm object-cover"
        />
        <span className="text-xs font-extrabold uppercase tracking-wider">{current.short}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-amber-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 rounded-xl border border-amber-500/40 bg-zinc-950/95 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.85)] py-1.5 z-[80]"
        >
          {LANGUAGES.map((lang) => {
            const active = lang.code === locale;
            return (
              <button
                key={lang.code}
                type="button"
                role="menuitem"
                onClick={() => {
                  setLocale(lang.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 text-left transition-colors ${
                  active
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'text-white hover:bg-amber-500/10'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://flagcdn.com/w20/${lang.flag}.png`}
                  width={20}
                  height={15}
                  alt={lang.code}
                  className="rounded-sm object-cover shrink-0"
                />
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold">{lang.name}</span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider">{lang.sub}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
