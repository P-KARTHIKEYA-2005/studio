import React from 'react';
import { Brain, Zap, Target, Users } from 'lucide-react';

const strengths = [
  { icon: Brain, label: 'Problem Solving', desc: 'Creative approaches to complex technical challenges.' },
  { icon: Zap, label: 'Fast Learner', desc: 'Rapidly adapting to new tech stacks and methodologies.' },
  { icon: Target, label: 'Analytical Thinking', desc: 'Data-driven decision making and strategic planning.' },
  { icon: Users, label: 'Team Collaboration', desc: 'Effective communication in cross-functional teams.' },
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="font-headline text-4xl font-bold">Professional <span className="text-gradient">Summary</span></h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                As a Machine Learning Engineer and AI Researcher, I thrive at the intersection of mathematical theory and practical software engineering. My journey is fueled by a passion for building intelligent systems that can perceive, reason, and learn.
              </p>
              <p>
                I specialize in Deep Learning architectures, particularly for Computer Vision and NLP tasks. With a background in Cloud DevOps, I ensure that the models I build are not just accurate in research, but robust and scalable in production.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {strengths.map((s, idx) => (
              <div key={idx} className="glass-card p-6 rounded-2xl space-y-3 group hover:-translate-y-2">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-headline font-bold text-lg">{s.label}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};