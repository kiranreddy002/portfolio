import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';

const KEY = 'intro-seen';

/**
 * Opening screen: the name rises letter by letter, a line draws under it, then the screen
 * wipes up to show the site. Plays once per visit and never with reduced motion.
 */
export function Intro() {
  const [show] = useState(() => {
    try {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem(KEY);
    } catch {
      return false; // storage blocked: skip the intro
    }
  });
  const [done, setDone] = useState(!show);

  useEffect(() => {
    if (!show) return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => {
      document.body.style.overflow = '';
      setDone(true);
    }, 2300);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = '';
    };
  }, [show]);

  if (done) return null;
  return (
    <div className="intro" aria-hidden>
      <div className="px-6 text-center">
        <p className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {[...profile.name].map((c, i) => (
            <span key={i} className="intro-l">
              <span style={{ animationDelay: `${0.1 + i * 0.045}s` }}>{c === ' ' ? '\u00A0' : c}</span>
            </span>
          ))}
        </p>
        <div className="intro-bar mx-auto mt-6 h-0.5 w-48 rounded-full bg-gradient-to-r from-brand-deep via-brand to-sky-400" />
        <p className="intro-tag mt-4 text-xs uppercase tracking-[0.3em] text-slate-400">{profile.title}</p>
      </div>
    </div>
  );
}
