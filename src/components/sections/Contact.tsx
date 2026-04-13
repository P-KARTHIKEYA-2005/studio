import React from 'react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';

const contactLinks = [
  { icon: Mail, label: 'Email', value: 'pudipeddi.k@example.com', href: 'mailto:pudipeddi.k@example.com' },
  { icon: Phone, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: Linkedin, label: 'LinkedIn', value: 'in/pudipeddikarthikeya', href: '#' },
  { icon: Github, label: 'GitHub', value: 'github.com/karthikeya-p', href: '#' },
];

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-headline text-4xl font-bold">Let&apos;s Build <span className="text-gradient">Together</span></h2>
              <p className="text-muted-foreground text-lg">
                I&apos;m always open to discussing innovative AI projects, research collaborations, or software development opportunities.
              </p>
            </div>

            <div className="space-y-4">
              {contactLinks.map((link, idx) => (
                <a 
                  key={idx} 
                  href={link.href}
                  className="flex items-center gap-6 p-6 rounded-2xl glass-card group hover:scale-[1.02]"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <link.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{link.label}</p>
                    <p className="text-xl font-medium text-white">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="glass-card p-10 rounded-[2.5rem]">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Your Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Subject</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Message</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Hello, I'd like to talk about..."></textarea>
              </div>
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 neon-glow">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};