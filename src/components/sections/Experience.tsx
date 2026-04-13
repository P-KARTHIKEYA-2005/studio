import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Machine Learning Intern',
    company: 'Unified Mentor',
    period: '2023 - Present',
    description: 'Developing and optimizing deep learning models for sequence prediction tasks. Collaborated with senior engineers to implement research papers into production-ready code.',
    tags: ['NLP', 'Transformers', 'Deployment']
  },
  {
    role: 'Application Tester Intern',
    company: 'Hypstuma Company',
    period: '2022 - 2023',
    description: 'Ensured quality assurance for high-traffic mobile applications. Developed automated testing scripts that reduced manual testing time by 60%.',
    tags: ['QA', 'Automation', 'Python']
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-white/[0.02]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-4xl font-bold">Career <span className="text-gradient">Journey</span></h2>
          <p className="text-muted-foreground">My professional growth and industrial contributions.</p>
        </div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-10">
              {/* Timeline dot */}
              <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-background border-4 border-primary shadow-[0_0_10px_rgba(117,97,238,0.5)]"></div>
              
              <div className="glass-card p-8 rounded-3xl hover:translate-x-2 transition-all">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-headline text-2xl font-bold text-white">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-sm text-muted-foreground border border-white/10">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {exp.tags.map((tag, i) => (
                    <span key={i} className="text-xs px-3 py-1.5 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};