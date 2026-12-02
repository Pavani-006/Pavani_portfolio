import contactGif from '../assets/contact.gif';
import ScrollReveal from './ScrollReveal';
import { Highlighter } from '@/components/ui/highlighter';

export default function About() {
  return (
    <section id="about" className="overflow-hidden bg-white px-6 py-24 text-slate-900 sm:px-12 lg:px-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10">
          <p className="mb-3 font-mono text-sm uppercase tracking-[0.25em] text-cyan-700">A little about me</p>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            <Highlighter action="underline" color="#67e8f9" isView>
              Curious by nature.
            </Highlighter>
            <br />Builder by choice.
          </h2>
          <ScrollReveal
            containerClassName="mt-7"
            textClassName="text-base leading-relaxed text-slate-600 sm:text-lg"
            baseOpacity={0.15}
            baseRotation={1.5}
            blurStrength={3}
          >
            I’m Pavani, a student developer who enjoys turning ideas into useful,
            well-structured applications. I work across frontend and backend
            technologies, and I’m building a strong foundation in data structures,
            databases, operating systems, and generative AI.
          </ScrollReveal>
          <p className="mt-5 max-w-2xl leading-relaxed text-slate-600">
            I’ve explored AI image annotation and evaluation through a 14-day
            internship with Student Tribe, and volunteered with event coordination
            at the TakeOver Hackathon in NIAT Hyderabad.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Problem solving', 'Full-stack projects', 'AI & data quality', 'Team collaboration'].map((item) => (
              <span key={item} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-8 rounded-full bg-cyan-200/50 blur-3xl" />
          <img
            src={contactGif}
            alt="Animated illustration of a developer working at a laptop"
            loading="lazy"
            decoding="async"
            className="relative z-10 aspect-square w-full rounded-3xl object-cover"
          />
          <div className="absolute -bottom-4 -left-4 z-20 rounded-2xl bg-[#10141b] px-5 py-4 text-white shadow-xl">
            <span className="block font-mono text-xs uppercase tracking-widest text-cyan-300">Currently</span>
            <span className="mt-1 block font-semibold">Learning. Building. Growing.</span>
          </div>
        </div>
      </div>
    </section>
  );
}