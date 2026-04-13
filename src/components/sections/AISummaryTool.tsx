"use client";

import React, { useState } from 'react';
import { generateProjectSummary, GenerateProjectSummaryInput } from '@/ai/flows/generate-project-summary';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export const AISummaryTool = () => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState<GenerateProjectSummaryInput>({
    projectName: '',
    description: '',
    techStack: [],
    keyAchievements: []
  });

  const handleGenerate = async () => {
    if (!formData.projectName || !formData.description) {
      toast({
        title: "Missing Information",
        description: "Please provide a project name and description.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const result = await generateProjectSummary(formData);
      setSummary(result.summary);
    } catch (error) {
      toast({
        title: "AI Generation Error",
        description: "Failed to generate summary. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="glass-card rounded-[2.5rem] p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
            <Sparkles className="w-32 h-32 text-primary" />
          </div>

          <div className="space-y-6 relative z-10">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold flex items-center gap-3">
                AI Project <span className="text-gradient">Summarizer</span>
                <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              </h2>
              <p className="text-muted-foreground">
                Recruiters love concise summaries. Use my custom AI tool to generate professional blurbs for your own projects.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Project Name</label>
                  <Input 
                    placeholder="e.g. YOLO Image Classifier" 
                    className="bg-white/5 border-white/10"
                    value={formData.projectName}
                    onChange={(e) => setFormData({...formData, projectName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Tech Stack (comma separated)</label>
                  <Input 
                    placeholder="e.g. Python, PyTorch, React" 
                    className="bg-white/5 border-white/10"
                    onChange={(e) => setFormData({...formData, techStack: e.target.value.split(',').map(s => s.trim())})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Key Achievements (comma separated)</label>
                  <Textarea 
                    placeholder="e.g. Improved accuracy by 20%, Deployed to AWS" 
                    className="bg-white/5 border-white/10 h-32"
                    onChange={(e) => setFormData({...formData, keyAchievements: e.target.value.split(',').map(s => s.trim())})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Project Description</label>
                  <Textarea 
                    placeholder="Describe the problem you solved and the approach you took..." 
                    className="bg-white/5 border-white/10 h-[268px]"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-white h-14 rounded-2xl text-lg font-bold transition-all neon-glow"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Sparkles className="w-5 h-5 mr-2" />}
              Generate Professional Summary
            </Button>

            {summary && (
              <div className="mt-8 p-6 rounded-2xl bg-primary/10 border border-primary/20 relative animate-in fade-in slide-in-from-bottom-4">
                <button 
                  onClick={copyToClipboard}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                </button>
                <h4 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">AI Generated Blurb</h4>
                <p className="text-lg leading-relaxed text-white/90 italic">
                  &quot;{summary}&quot;
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};