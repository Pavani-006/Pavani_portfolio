import { createElement } from 'react';
import { Database, Landmark, Tv } from 'lucide-react';
import GlareHover from './GlareHover';
import { Highlighter } from '@/components/ui/highlighter';
import { InteractiveGridPattern } from '@/components/ui/interactive-grid-pattern';
import { cn } from '@/lib/utils';

const projects = [
  {
    number: '01',
    title: 'Temples Explores Mysteries',
    subtitle: 'Temple exploration & cultural discovery',
    description:
      'A web experience for exploring temples and discovering cultural and historical information. Built with reusable, component-based UI and a modern Vite workflow.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    Icon: Landmark,
  },
  {
    number: '02',
    title: 'Peblo TV Mini',
    subtitle: 'Full-stack media platform',
    description:
      'A media platform with a CMS dashboard and public viewer for managing shows, seasons, episodes, and multilingual content. Includes JWT authentication, role-based access, artwork validation, and local or Cloudflare R2 storage.',
    technologies: ['Python', 'FastAPI', 'React', 'JWT', 'Cloudflare R2', 'Docker'],
    Icon: Tv,
  },
  {
    number: '03',
    title: 'University Exam Management System',
    subtitle: 'SQL-based relational database design',
    description:
      'A relational schema for students, departments, faculty, courses, examinations, attendance, and enrollments, using primary, foreign, and composite keys to preserve data integrity.',
    technologies: ['SQL', 'DBMS', 'Relational design'],
    Icon: Database,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative isolate overflow-hidden bg-[#10141b] px-6 py-24 text-white sm:px-12 lg:px-20">
      <InteractiveGridPattern
        className={cn(
          'pointer-events-none absolute inset-0 z-0 h-full w-full opacity-40',
          '[mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]'
        )}
        width={36}
        height={36}
        squares={[28, 20]}
        squaresClassName="stroke-white/10"
      />
      <div className="relative z-10 mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.25em] text-cyan-300">Selected work</p>
        <h2 className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">
          <Highlighter action="underline" color="#67e8f9" isView>Projects</Highlighter>
        </h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map(({ Icon, ...project }) => (
            <GlareHover
              key={project.number}
              width="100%"
              height="470px"
              background="#171c26"
              borderRadius="20px"
              glareColor="#67e8f9"
              glareOpacity={0.14}
              glareSize={220}
              transitionDuration={850}
              className="h-full border-white/10"
            >
              <article className="flex h-full w-full flex-col p-6 sm:p-7">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-sm text-cyan-300">{project.number}</span>
                  {createElement(Icon, { 'aria-hidden': true, size: 25, className: 'text-cyan-200' })}
                </div>
                <p className="mb-2 text-sm text-slate-400">{project.subtitle}</p>
                <h3 className="text-2xl font-semibold leading-tight">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-200">
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </GlareHover>
          ))}
        </div>
      </div>
    </section>
  );
}
