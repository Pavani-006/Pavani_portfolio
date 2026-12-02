import { GraduationCap, Sparkles } from 'lucide-react';
import { Highlighter } from '@/components/ui/highlighter';

const education = [
  {
    institution: 'Birla Institute of Technology and Science, Pilani',
    program: 'Bachelor of Science',
    period: '2024 – 2028',
    result: 'CGPA: 7.33',
  },
  {
    institution: 'SR Junior College',
    program: 'Class XII · State Board',
    period: '2022 – 2024',
    result: 'Percentage: 61.1%',
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-white px-6 py-24 text-slate-900 sm:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-sm uppercase tracking-[0.25em] text-cyan-700">My academic journey</p>
        <h2 className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl">
          <Highlighter action="underline" color="#67e8f9" isView>Education</Highlighter>
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.institution} className="rounded-2xl border border-slate-200 p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-sm text-cyan-700">{item.period}</p>
                <GraduationCap aria-hidden="true" className="text-cyan-700" size={23} />
              </div>
              <h3 className="text-xl font-semibold">{item.institution}</h3>
              <p className="mt-2 text-slate-600">{item.program}</p>
              <p className="mt-5 text-sm font-medium text-slate-500">{item.result}</p>
            </article>
          ))}
        </div>
        <article className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
          <p className="flex items-center gap-2 font-mono text-sm text-cyan-700">
            <Sparkles aria-hidden="true" size={16} /> Additional experience
          </p>
          <h3 className="mt-2 text-xl font-semibold">AI Image Annotation Intern · Student Tribe</h3>
          <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">
            Completed a 14-day internship focused on image annotation, evaluation of AI-generated images, and data quality assurance for machine learning models.
          </p>
          <p className="mt-6 font-semibold">Volunteer Management · TakeOver Hackathon, NIAT Hyderabad</p>
          <p className="mt-2 leading-relaxed text-slate-600">Supported volunteer coordination and event management.</p>
          <p className="mt-6 font-semibold">Participant · NIAT × BASE44 Hackathon</p>
        </article>
      </div>
    </section>
  );
}
