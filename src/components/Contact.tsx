import { Mail } from 'lucide-react';
import { contact, enquiryMessage, isSet, links } from '@/data/profile';
import { LinkedInIcon } from './BrandIcons';
import { Reveal } from './Reveal';

export function Contact() {
  // Both open in the browser (or the app on phones). A plain mailto: link does nothing on
  // computers without an email app set up, so email goes through Gmail's compose page.
  const emailStart = isSet(contact.email)
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(enquiryMessage + '\n\n')}`
    : null;

  return (
    <section id="contact" className="section bg-white dark:bg-ink-soft/40">
      <div className="container-x">
        <Reveal motion="zoom" className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" aria-hidden />
          <p className="eyebrow relative justify-center !text-brand">Contact</p>
          <h2 className="relative mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight !text-white sm:text-5xl">Let&apos;s connect.</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-slate-400">Whether it&apos;s a role, a project or just a chat about tech, the quickest way to reach me is email or LinkedIn.</p>
          {(emailStart || isSet(links.linkedin)) && (
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              {emailStart && (
                <a href={emailStart} target="_blank" rel="noopener noreferrer" className="btn-primary px-8 py-4 text-base">
                  <Mail className="h-5 w-5" /> Send an email
                </a>
              )}
              {isSet(links.linkedin) && (
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost !border-white/25 px-8 py-4 text-base !text-white hover:!border-brand hover:!text-brand"
                >
                  <LinkedInIcon className="h-5 w-5" /> Connect on LinkedIn
                </a>
              )}
            </div>
          )}
        </Reveal>

      </div>
    </section>
  );
}
