import React from 'react';
import { Code2, BrainCircuit, Globe, Wrench } from 'lucide-react';

const skillGroups = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Python', 'Java', 'C', 'Bash']
  },
  {
    title: 'AI/ML',
    icon: BrainCircuit,
    skills: ['TensorFlow', 'PyTorch', 'Deep Learning', 'NLP', 'Computer Vision']
  },
  {
    title: 'Web Technologies',
    icon: Globe,
    skills: ['React', 'HTML', 'CSS', 'JS', 'Flask', 'Django']
  },
  {
    title: 'Tools & Others',
    icon: Wrench,
    skills: ['Git', 'Linux', 'Power BI', 'Docker', 'AWS']
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline text-4xl font-bold">Technical <span className="text-gradient">Arsenal</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to bring intelligent ideas to life.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="glass-card p-8 rounded-3xl hover:bg-white/[0.08] group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <group.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-xl font-bold mb-6">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium hover:border-primary/50 hover:text-primary transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};