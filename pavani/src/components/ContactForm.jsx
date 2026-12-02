import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import contactGif from '../assets/contact2.gif';
import Magnet from './Magnet';
import { Highlighter } from '@/components/ui/highlighter';

export default function ContactForm() {
  return (
    <section id="contact" className="overflow-hidden bg-white px-6 py-24 text-slate-900 sm:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-3xl bg-slate-50 p-7 sm:p-12 lg:grid-cols-[1fr_0.85fr] lg:p-14">
        <div>
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.25em] text-cyan-700">Have a project in mind?</p>
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
            <Highlighter action="underline" color="#67e8f9" isView>
              Let’s build something meaningful.
            </Highlighter>
          </h2>
            <p className="mt-5 max-w-xl leading-relaxed text-slate-600">
              I’m always happy to connect about software, collaborations, and opportunities to learn.
            </p>
          <div className="mt-7 flex flex-col items-start gap-3">
            <Magnet padding={55} magnetStrength={10}>
              <a href="mailto:eragadindlapavani2006@gmail.com" className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-medium shadow-sm transition hover:text-cyan-700">
                <Mail size={18} /> Email me <ArrowUpRight size={16} />
              </a>
            </Magnet>
            <Magnet padding={55} magnetStrength={10}>
              <a href="tel:+919347428381" className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-medium shadow-sm transition hover:text-cyan-700">
                <Phone size={18} /> +91 93474 28381 <ArrowUpRight size={16} />
              </a>
            </Magnet>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-10 rounded-full bg-cyan-200/60 blur-3xl" />
          <img
            src={contactGif}
            alt="Animated illustration from the portfolio template"
            loading="lazy"
            decoding="async"
            className="relative z-10 aspect-[1.2] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
      <footer className="mx-auto mt-12 flex max-w-6xl flex-col justify-between gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row">
        <span>© {new Date().getFullYear()} Eragadindla Pavani</span>
        <a href="/updated_pavani_resume.pdf" download className="transition hover:text-slate-900">Download my resume</a>
      </footer>
    </section>
  );
}
