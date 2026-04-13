import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Hero = () => {
  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-blob"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[150px] animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 order-2 md:order-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new opportunities
          </div>

          <div className="space-y-4">
            <h1 className="font-headline text-5xl md:text-7xl font-bold leading-tight">
              Pudipeddi <span className="text-gradient">Karthikeya</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              Machine Learning Engineer & AI Researcher
            </p>
            <p className="max-w-lg text-lg text-muted-foreground/80 leading-relaxed">
              Building intelligent systems using AI, Deep Learning, and Computer Vision. Specialized in creating scalable, data-driven solutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="group bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-2xl font-semibold transition-all flex items-center gap-2 neon-glow">
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#contact" className="px-8 py-4 rounded-2xl font-semibold border border-white/10 hover:bg-white/5 transition-all">
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6 pt-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Mail className="w-6 h-6" /></a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl rotate-6 animate-float opacity-20"></div>
            <div className="absolute inset-0 glass border-white/20 rounded-3xl -rotate-3 transition-transform hover:rotate-0 duration-500 overflow-hidden">
              {profileImg && (
                <Image
                  src={profileImg.imageUrl}
                  alt={profileImg.description}
                  fill
                  className="object-cover"
                  data-ai-hint={profileImg.imageHint}
                />
              )}
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 glass p-4 rounded-2xl shadow-xl animate-float animation-delay-2000">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">ML Models</p>
                  <p className="text-sm font-bold">98.5% Accuracy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { Cpu } from 'lucide-react';