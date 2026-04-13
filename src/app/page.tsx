import React from 'react';
import { Navbar } from '@/components/ui/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { AISummaryTool } from '@/components/sections/AISummaryTool';
import { Contact } from '@/components/sections/Contact';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <Hero />
      
      <About />
      
      <Skills />
      
      <Projects />
      
      <Experience />
      
      <AISummaryTool />
      
      <Contact />

      <footer className="py-12 border-t border-white/5 text-center text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <p>© {new Date().getFullYear()} Pudipeddi Karthikeya. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      <Toaster />
    </main>
  );
}