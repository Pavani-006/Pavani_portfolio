import { VelocityText } from './ScrollVelocity';
import {
  Css,
  Docker,
  Git,
  Html,
  Javascript,
  MongoDB,
  Mysql,
  Node,
  PostgreSQL,
  ReactLogo,
  Typescript,
} from './SkillLogos';
import { Highlighter } from '@/components/ui/highlighter';

const skillGroups = [
  { title: 'Languages', items: ['C++', 'Python', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Frameworks & libraries', items: ['React', 'Vite', 'FastAPI', 'Node.js', 'Express'] },
  { title: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { title: 'Tools & technologies', items: ['Git', 'GitHub', 'Docker', 'JWT', 'Cloudflare R2', 'Socket.io', 'VS Code', 'Excel', 'Unix/Linux'] },
  { title: 'Coursework', items: ['Data Structures & Algorithms', 'DBMS', 'OOP', 'Operating Systems', 'Computer Networks', 'SQL', 'LLMs & Generative AI'] },
];

const skillsRowOne = [
  <ReactLogo key="react" />,
  <Javascript key="javascript" />,
  <Typescript key="typescript" />,
  <Node key="node" />,
  <Git key="git" />,
  <Docker key="docker" />,
];

const skillsRowTwo = [
  <Html key="html" />,
  <Css key="css" />,
  <Mysql key="mysql" />,
  <PostgreSQL key="postgresql" />,
  <MongoDB key="mongodb" />,
];

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 px-6 py-24 text-slate-900 sm:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.25em] text-cyan-700">What I work with</p>
        <h2 className="mb-10 text-4xl font-bold tracking-tight sm:text-5xl">
          <Highlighter action="underline" color="#67e8f9" isView>Skills & toolkit</Highlighter>
        </h2>
        <div className="relative mb-12 flex flex-col gap-5 overflow-hidden" aria-hidden="true">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-slate-50 to-transparent sm:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-slate-50 to-transparent sm:w-24" />
          <VelocityText baseVelocity={-28} numCopies={4} className="items-center gap-10 px-4">
            {skillsRowOne.map((logo, index) => (
              <div key={index} className="h-14 w-14 opacity-80 transition hover:opacity-100 sm:h-16 sm:w-16">
                {logo}
              </div>
            ))}
          </VelocityText>
          <VelocityText baseVelocity={28} numCopies={4} className="items-center gap-10 px-4">
            {skillsRowTwo.map((logo, index) => (
              <div key={index} className="h-12 w-12 opacity-70 transition hover:opacity-100 sm:h-14 sm:w-14">
                {logo}
              </div>
            ))}
          </VelocityText>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}