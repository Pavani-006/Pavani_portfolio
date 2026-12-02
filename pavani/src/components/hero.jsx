import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Download, Mail } from 'lucide-react';
import Magnet from './Magnet';
import RotatingText from './RotatingText';
import { WordRotate } from '@/components/ui/word-rotate';

const roles = [
  'Full-stack developer',
  'Computer science student',
  'React & FastAPI builder',
];

const Spline = lazy(() => import('@splinetool/react-spline'));

export default function Hero() {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setTimeout(() => setShowScene(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#10141b] px-6 py-28 text-white sm:px-12 lg:px-20">
      {showScene && (
        <div className="absolute inset-0 z-0 opacity-80" aria-hidden="true">
          <Suspense fallback={null}>
            <Spline scene="/scene.splinecode" />
          </Suspense>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#10141b]/95 via-[#10141b]/75 to-[#10141b]/25" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#10141b]/70 via-transparent to-[#10141b]/25" />

      <div className="relative z-20 mx-auto w-full max-w-6xl text-center">
        <div className="mb-4 flex items-center justify-center gap-2 font-mono text-sm uppercase tracking-[0.3em] text-cyan-300">
          <WordRotate words={['Hello', 'Namaste', 'Welcome']} className="text-cyan-300" />
          <span>I’m</span>
        </div>
        <h1 className="mx-auto max-w-4xl text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          ERAGADINDLA
          <span className="mt-2 block text-white/65">PAVANI</span>
        </h1>
        <div className="mt-6 flex min-h-9 justify-center text-lg font-medium text-cyan-200 sm:text-2xl">
          <span className="sr-only">{roles.join(', ')}</span>
          <RotatingText
            texts={roles}
            rotationInterval={3200}
            staggerDuration={0.035}
            staggerFrom="last"
            mainClassName="inline-flex"
            splitLevelClassName="overflow-hidden"
          />
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          I build thoughtful web applications, from polished React interfaces
          to reliable backend services. Currently pursuing a Bachelor of Science
          at Birla Institute of Technology and Science, Pilani.
        </p>

        <Magnet
          padding={70}
          magnetStrength={12}
          wrapperClassName="mt-9 inline-block"
        >
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Explore my work <ArrowRight size={18} />
            </a>
            <a
              href="/updated_pavani_resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-6 py-3 font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              Download resume <Download size={18} />
            </a>
            <a
              href="mailto:eragadindlapavani2006@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-6 py-3 font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              Get in touch <Mail size={18} />
            </a>
          </div>
        </Magnet>

        <a
          href="#about"
          aria-label="Scroll to about section"
          className="mt-16 inline-flex items-center gap-3 text-sm text-slate-300 transition hover:text-white"
        >
          <ArrowDown size={16} /> Scroll to discover
        </a>
      </div>
    </section>
  );
}
