import { Database, Globe, LayoutTemplate, Megaphone } from 'lucide-react';
import { services } from '@/data/profile';
import { motionForColumn, Reveal } from './Reveal';

const ICONS = { globe: Globe, layout: LayoutTemplate, database: Database, megaphone: Megaphone };

export function Services() {
  return (
    <section aria-labelledby="services-title" className="pb-8">
      <div className="container-x">
        <h2 id="services-title" className="sr-only">
          What I do
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.title} motion={motionForColumn(i, 2)} className="card group p-7 transition-colors duration-300 hover:border-brand/60">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand-deep transition group-hover:bg-brand group-hover:text-ink dark:text-brand">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.text}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
