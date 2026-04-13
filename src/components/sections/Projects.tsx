import React from 'react';
import Image from 'next/image';
import { ExternalLink, Github, Trophy } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    id: 'project-yolo',
    title: 'YOLO Image Classification',
    description: 'High-performance real-time object detection system using custom YOLOv8 architecture optimized for mobile devices.',
    techStack: ['Python', 'PyTorch', 'YOLOv8', 'OpenCV'],
    achievements: ['98% detection accuracy', 'Reduced latency by 40%', 'Real-time processing at 60 FPS'],
  },
  {
    id: 'project-traffic',
    title: 'AI Traffic Prediction',
    description: 'Smart city solution using LSTM networks to predict traffic congestion with real-time sensor data integration.',
    techStack: ['TensorFlow', 'Keras', 'Flask', 'Power BI'],
    achievements: ['Integrated 500+ sensors', '30% improvement in flow', 'Deployed in 3 test cities'],
  },
  {
    id: 'project-student',
    title: 'Performance Dashboard',
    description: 'Comprehensive analytics platform for educational institutions to monitor and predict student success rates.',
    techStack: ['React', 'Django', 'PostgreSQL', 'Scikit-Learn'],
    achievements: ['Predicted at-risk students', 'Automated reports', 'Served 2k+ users'],
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="font-headline text-4xl font-bold">Featured <span className="text-gradient">Projects</span></h2>
            <p className="text-muted-foreground max-w-xl">
              Exploring the boundaries of AI through practical, impactful applications.
            </p>
          </div>
          <a href="#" className="text-primary font-semibold flex items-center gap-2 hover:underline">
            View All Projects <Github className="w-5 h-5" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const img = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <div key={project.id} className="glass-card rounded-3xl overflow-hidden flex flex-col group">
                <div className="relative h-56 overflow-hidden">
                  {img && (
                    <Image 
                      src={img.imageUrl} 
                      alt={img.description} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={img.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="p-2 rounded-full glass hover:bg-primary transition-colors">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-full glass hover:bg-primary transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-8 space-y-6 flex-1 flex flex-col">
                  <div className="space-y-3">
                    <h3 className="font-headline text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-3">{project.description}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                      <Trophy className="w-4 h-4" /> Key Achievements
                    </div>
                    <ul className="space-y-2">
                      {project.achievements.map((ach, i) => (
                        <li key={i} className="text-xs text-muted-foreground/80 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/40"></span> {ach}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 mt-auto flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-medium text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};