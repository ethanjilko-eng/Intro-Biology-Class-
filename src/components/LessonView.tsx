/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, ArrowRight, PlayCircle } from 'lucide-react';
import { Lesson } from '../types';

interface LessonViewProps {
  lesson: Lesson;
  onComplete: (id: string) => void;
  isCompleted: boolean;
  onBack: () => void;
}

export const LessonView = ({ lesson, onComplete, isCompleted, onBack }: LessonViewProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto px-4 py-32"
    >
      <button 
        onClick={onBack}
        className="mb-12 text-primary font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-2 hover:translate-x-[-4px] transition-all"
      >
        <ArrowRight className="rotate-180" size={14} />
        Exit to Dashboard
      </button>

      <div className="bg-white rounded-[3rem] border border-border-subtle shadow-[0_15px_40px_rgba(0,0,0,0.02)] overflow-hidden">
        {/* Progress Header */}
        <div className="bg-primary-subtle px-10 py-5 flex items-center justify-between border-b border-border-subtle">
          <div className="flex items-center gap-3 text-primary font-bold text-[10px] uppercase tracking-widest">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Lecture Active • Session 2.2</span>
          </div>
          {isCompleted && (
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest">
              <CheckCircle2 size={16} />
              <span>Verified Complete</span>
            </div>
          )}
        </div>

        <div className="p-10 md:p-20">
          <header className="mb-16">
            <span className="inline-block px-3 py-1 bg-primary-light text-primary text-[10px] font-bold uppercase tracking-widest rounded-full mb-6">
              {lesson.moduleName || 'Introductory Biology'}
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-light text-editorial-text leading-tight">{lesson.title}</h1>
          </header>
          
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-8 prose prose-slate prose-lg max-w-none">
              <p className="text-xl md:text-2xl font-serif italic text-editorial-muted mb-12 leading-relaxed">
                {lesson.content}
              </p>
              
              {lesson.keyConcept && (
                <div className="bg-editorial-bg rounded-3xl p-10 border border-border-subtle my-16">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-editorial-muted mb-6 flex items-center gap-2">
                    <BookOpen className="text-primary" size={18} />
                    Scientific Framework
                  </h3>
                  <h4 className="text-2xl font-serif font-bold mb-6">{lesson.keyConcept.title}</h4>
                  <p className="text-editorial-muted mb-8 leading-relaxed font-serif italic">
                    {lesson.keyConcept.description}
                  </p>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {lesson.keyConcept.items.map((level) => (
                      <div key={level} className="bg-white p-5 rounded-2xl text-center border border-border-subtle shadow-sm">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {lesson.interactiveCheckpoint && (
                <div className="my-16 p-10 bg-primary-subtle border border-border-medium rounded-[2.5rem]">
                  <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-primary mb-6">Interactive Checkpoint</h3>
                  <h4 className="text-3xl font-serif font-light mb-6 leading-tight">
                    {lesson.interactiveCheckpoint.question}
                  </h4>
                  {lesson.interactiveCheckpoint.hint && (
                    <p className="text-editorial-muted mb-10 font-serif italic">{lesson.interactiveCheckpoint.hint}</p>
                  )}
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {lesson.interactiveCheckpoint.options.map((item) => (
                      <button 
                        key={item.name}
                        onClick={() => {
                          if (item.correct) alert('Verification Success: Correct Response.');
                          else alert('Analysis Required: Attempt another selection focus.');
                        }}
                        className="p-5 bg-white border border-border-subtle rounded-2xl font-bold text-sm text-editorial-muted hover:border-primary hover:text-primary transition-all active:scale-[0.98] text-left flex justify-between items-center group shadow-sm"
                      >
                        {item.name}
                        <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-lg text-editorial-muted mb-12 leading-relaxed font-serif">
                {isCompleted ? "You've successfully analyzed the core principles of this unit. Revisit the materials as needed to reinforce your recall." : "Biological systems are complex but follow predictable patterns. By studying how organisms maintain homeostasis, we can understand how life adapts to dynamic environmental stressors."}
              </p>
            </div>

            <aside className="md:col-span-4 space-y-10">
              <div className="aspect-square bg-primary-light rounded-3xl relative overflow-hidden border border-border-medium flex items-center justify-center p-8 group">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #2D5A27 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
                <div className="w-full h-full bg-white rounded-3xl shadow-inner flex items-center justify-center p-10 border border-border-subtle group-hover:scale-[1.02] transition-transform">
                   <div className="w-full h-1/2 border-4 border-dashed border-primary/20 rounded-full animate-pulse"></div>
                </div>
                <span className="absolute bottom-6 left-6 text-[9px] uppercase font-bold tracking-[0.2em] text-primary bg-white/80 backdrop-blur-md px-3 py-1 rounded-full border border-border-subtle">Scientific Imagery • {lesson.title}</span>
              </div>

              {lesson.contextualInsights && (
                <div className="bg-editorial-bg border border-border-subtle rounded-3xl p-8 shadow-sm">
                  <h5 className="text-[10px] uppercase font-bold tracking-widest text-primary mb-6">Contextual Insights</h5>
                  <div className="space-y-6">
                    <div className="pb-6 border-b border-border-subtle">
                        <h4 className="font-serif font-bold text-sm mb-2 uppercase tracking-wide">Think About It</h4>
                        <p className="text-xs text-editorial-muted leading-relaxed italic">{lesson.contextualInsights.thinkAboutIt}</p>
                    </div>
                    <div>
                        <h4 className="font-serif font-bold text-sm mb-2 uppercase tracking-wide">Clinical Link</h4>
                        <p className="text-xs text-editorial-muted leading-relaxed italic">{lesson.contextualInsights.clinicalLink}</p>
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>

          <div className="mt-20 pt-16 border-t border-border-subtle flex flex-col sm:flex-row gap-6">
            {!isCompleted && (
              <button 
                onClick={() => onComplete(lesson.id)}
                className="px-12 py-5 bg-primary text-white rounded-xl text-lg font-bold shadow-xl shadow-primary/10 hover:bg-primary/95 transition-all flex items-center justify-center gap-3"
              >
                Mark as Complete
                <ArrowRight size={20} />
              </button>
            )}
            {isCompleted && (
              <button 
                onClick={onBack}
                className="px-12 py-5 bg-primary text-white rounded-xl text-lg font-bold shadow-xl shadow-primary/10 hover:bg-primary/95 transition-all flex items-center justify-center gap-3"
              >
                Advance Curriculum
                <ArrowRight size={20} />
              </button>
            )}
            <button className="px-12 py-5 bg-white text-editorial-text border border-border-medium rounded-xl text-lg font-bold hover:bg-primary-subtle transition-all">
              Download Resources
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
