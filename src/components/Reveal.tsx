import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

/**
 * Scroll-linked 3D motion. Each element moves with the scroll (in both directions, not just once):
 *  - rise:  tilts up from below
 *  - left:  swings in from the left like a door
 *  - right: swings in from the right
 *  - zoom:  grows towards you
 * When it reaches the top of the screen it tilts back a little as it leaves.
 * One shared scroll listener drives every element. Off for people who prefer reduced motion.
 */
export type Motion = 'rise' | 'left' | 'right' | 'zoom';

const items = new Map<HTMLElement, Motion>();
let raf = 0;
let started = false;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ORIGIN: Record<Motion, string> = { rise: '50% 100%', left: '0% 50%', right: '100% 50%', zoom: '50% 50%' };

function enterTransform(m: Motion, k: number) {
  // k: 1 = still below the screen, 0 = fully in place
  switch (m) {
    case 'left':
      return `translateX(${-k * 80}px) rotateY(${k * 40}deg)`;
    case 'right':
      return `translateX(${k * 80}px) rotateY(${-k * 40}deg)`;
    case 'zoom':
      return `scale(${1 - k * 0.22}) rotateX(${k * 22}deg)`;
    default:
      return `translateY(${k * 70}px) rotateX(${k * 32}deg) scale(${1 - k * 0.06})`;
  }
}

function update() {
  raf = 0;
  const vh = window.innerHeight;
  items.forEach((m, el) => {
    const r = el.getBoundingClientRect();
    // Entering: from its top at the bottom edge of the screen until it is 35% of the way up.
    const enter = clamp((vh - r.top) / (vh * 0.35));
    // Leaving: as its bottom passes the top 15% of the screen.
    const leave = clamp((vh * 0.15 - r.bottom) / (vh * 0.3));
    if (enter >= 1 && leave <= 0) {
      el.style.transform = '';
      el.style.opacity = '';
      return;
    }
    let tf = `perspective(1200px) ${enterTransform(m, 1 - enter)}`;
    if (leave > 0) tf += ` rotateX(${-leave * 14}deg) scale(${1 - leave * 0.05})`;
    el.style.transform = tf;
    el.style.opacity = String(Math.min(enter, 1 - leave * 0.5));
  });
}

const schedule = () => {
  if (!raf) raf = requestAnimationFrame(update);
};

function start() {
  if (started) return;
  started = true;
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
}

export function Reveal({ children, as: Tag = 'div', motion = 'rise', className = '' }: { children: ReactNode; as?: ElementType; motion?: Motion; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.style.transformOrigin = ORIGIN[motion];
    items.set(el, motion);
    start();
    schedule();
    return () => {
      items.delete(el);
      el.style.transform = '';
      el.style.opacity = '';
    };
  }, [motion]);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}

/** Left card swings in from the left, the middle one rises, the right one swings in from the right. */
export const motionForColumn = (i: number, columns = 3): Motion => (columns === 3 ? (['left', 'rise', 'right'] as const)[i % 3] : i % 2 ? 'right' : 'left');
