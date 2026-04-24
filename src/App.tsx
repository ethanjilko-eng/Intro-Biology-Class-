/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronRight, 
  GraduationCap, 
  Menu, 
  X, 
  LayoutDashboard, 
  CheckCircle2, 
  Clock, 
  PlayCircle,
  Award,
  ArrowRight,
  User,
  Star,
  Zap,
  Target
} from 'lucide-react';
import { COURSE_MODULES, MODULE_QUIZZES } from './constants';
import { UserProgress, Module, Lesson, QuizQuestion } from './types';
import { LessonView } from './components/LessonView';
import { Quiz } from './components/Quiz';

// --- Mocks ---

const INSTRUCTOR_DATA = {
  name: "Dr. Elena Vance",
  role: "Lead Biology Professor",
  bio: "Dr. Vance has over 15 years of experience in cellular biology and a passion for making complex systems understandable for everyone. She has published 40+ papers and received the 'Teacher of the Decade' award in 2024.",
  stats: ["12k Students", "4.9 Rating", "15 Courses"]
};


// --- Sub-components ---

const Navbar = ({ 
  view, 
  setView, 
  isEnrolled,
  isMenuOpen,
  setIsMenuOpen 
}: { 
  view: string; 
  setView: (v: string) => void; 
  isEnrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (o: boolean) => void;
}) => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border-subtle shadow-[0_1px_2px_rgba(45,90,39,0.05)]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between h-20 items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setView('home')}
          id="nav-logo"
        >
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <BookOpen size={22} />
          </div>
          <span className="font-serif italic text-2xl font-bold text-primary tracking-tight">BioSphere</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <button onClick={() => setView('syllabus')} className={`text-sm font-bold uppercase tracking-widest ${view === 'syllabus' ? 'text-primary' : 'text-editorial-muted hover:text-primary transition-colors'}`}>Syllabus</button>
          {!isEnrolled ? (
            <>
              <button onClick={() => setView('instructor')} className="text-sm font-bold uppercase tracking-widest text-editorial-muted hover:text-primary transition-colors">Instructor</button>
              <button 
                onClick={() => setView('enroll')} 
                className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/95 transition-all shadow-[0_4px_12px_rgba(45,90,39,0.15)]"
              >
                Enroll Now
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setView('dashboard')} 
                className="flex items-center gap-2 px-5 py-2 bg-primary-light text-primary rounded-xl text-sm font-bold hover:bg-primary-light/80 transition-all border border-border-medium"
              >
                <LayoutDashboard size={16} />
                Dashboard
              </button>
              <div className="w-10 h-10 rounded-full bg-primary-light border border-border-medium flex items-center justify-center text-primary font-bold text-xs ring-2 ring-white">
                JD
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-slate-600">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </div>

    {/* Mobile menu */}
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
        >
          <div className="px-4 py-6 space-y-4">
            <button onClick={() => { setView('syllabus'); setIsMenuOpen(false); }} className="block w-full text-left text-lg font-medium text-slate-700">Syllabus</button>
            {!isEnrolled ? (
              <>
                <button onClick={() => { setView('instructor'); setIsMenuOpen(false); }} className="block w-full text-left text-lg font-medium text-slate-700">Instructor</button>
                <button 
                  onClick={() => { setView('enroll'); setIsMenuOpen(false); }} 
                  className="block w-full py-3 bg-primary text-white rounded-xl text-center font-bold"
                >
                  Enroll Now
                </button>
              </>
            ) : (
              <button 
                onClick={() => { setView('dashboard'); setIsMenuOpen(false); }} 
                className="block w-full py-3 bg-primary-light text-primary rounded-xl text-center font-bold"
              >
                Go to Dashboard
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </nav>
);

// --- Page Components ---

const HomePage = ({ onEnroll }: { onEnroll: () => void }) => (
  <div className="pt-32 pb-24 bg-editorial-bg">
    {/* Hero Section */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <span className="inline-block px-4 py-1.5 bg-primary-light text-primary border border-border-medium rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-10">
          Biological Sciences 101
        </span>
        <h1 className="text-6xl md:text-8xl font-serif font-light text-editorial-text leading-[1] mb-10 max-w-4xl mx-auto">
          The Science of <br /><span className="italic font-normal text-primary">Living Systems</span>
        </h1>
        <p className="text-xl md:text-2xl font-serif italic text-editorial-muted mb-12 max-w-2xl mx-auto leading-relaxed">
          From atmospheric carbon to the microscopic mitochondria—master the principles that define life on our planet.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onEnroll}
            className="group px-10 py-5 bg-primary text-white rounded-xl text-lg font-bold hover:bg-primary/95 transition-all flex items-center gap-3 shadow-xl shadow-primary/20"
          >
            Start Learning Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-10 py-5 bg-white text-editorial-text border border-border-medium rounded-xl text-lg font-bold hover:bg-primary-subtle transition-all">
            View Curriculum
          </button>
        </div>
      </motion.div>
    </section>

    {/* Social Proof */}
    <section className="mt-16 flex flex-wrap justify-center gap-8 items-center opacity-70 grayscale contrast-125">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-wrap justify-center gap-8 items-center"
      >
        <span className="font-serif font-bold text-2xl uppercase">Nature</span>
        <span className="font-serif font-bold text-2xl uppercase">Science</span>
        <span className="font-serif font-bold text-2xl uppercase">Cell</span>
        <span className="font-serif font-bold text-2xl uppercase">PubMed</span>
      </motion.div>
    </section>

    {/* Features / Value Prop */}
    <section className="mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { 
            title: "Evidence-Based Design", 
            desc: "Structured using active recall and spaced repetition for maximum retention.",
            icon: <CheckCircle2 className="text-primary" size={32} />
          },
          { 
            title: "Mobile-First Access", 
            desc: "Learn anywhere with short, thumb-friendly modules and interactive labs.",
            icon: <Clock className="text-primary" size={32} />
          },
          { 
            title: "Expert Instruction", 
            desc: "Guided by professors who simplify complex jargon into actionable knowledge.",
            icon: <Award className="text-primary" size={32} />
          }
        ].map((feat, idx) => (
          <div key={idx} className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="mb-6">{feat.icon}</div>
            <h3 className="text-2xl font-serif font-bold mb-3">{feat.title}</h3>
            <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const Dashboard = ({ 
  progress, 
  activeModuleId, 
  setActiveModuleId,
  setView 
}: { 
  progress: UserProgress; 
  activeModuleId: string;
  setActiveModuleId: (id: string) => void;
  setView: (v: string) => void;
}) => {
  const completedCount = progress.completedLessons.length;
  const totalLessons = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  const completionPercentage = Math.round((completedCount / totalLessons) * 100);

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-editorial-bg min-h-screen">
      <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-border-subtle pb-12">
        <div>
          <h1 className="text-5xl font-serif font-light mb-4">Welcome back,<br /><span className="italic font-normal">Candidate Scientist</span></h1>
          <p className="text-editorial-muted font-serif italic text-lg">“Biology is the only science in which multiplication means the same thing as division.”</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border-subtle flex items-center gap-8 min-w-[340px]">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="32" cy="32" r="28" fill="none" stroke="#F1F5EF" strokeWidth="4" />
              <circle 
                cx="32" cy="32" r="28" fill="none" stroke="#2D5A27" strokeWidth="4" 
                strokeDasharray="175.9" 
                strokeDashoffset={175.9 - (175.9 * completionPercentage) / 100}
                strokeLinecap="square"
              />
            </svg>
            <span className="absolute text-[10px] uppercase font-bold text-primary">{completionPercentage}%</span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-editorial-muted tracking-[0.2em] mb-1">Course Progression</p>
            <p className="text-2xl font-serif italic text-editorial-text">{completedCount} <span className="text-sm font-sans not-italic text-editorial-muted">of {totalLessons} Lectures</span></p>
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-[1fr_380px] gap-12">
        {/* Module List */}
        <section className="space-y-8">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-editorial-muted mb-8">Course Curriculum</h2>
          {COURSE_MODULES.map((module) => {
            const completedInModule = module.lessons.filter(l => progress.completedLessons.includes(l.id)).length;
            const isCompleted = completedInModule === module.lessons.length;
            
            return (
              <motion.div 
                key={module.id}
                whileHover={{ x: 4 }}
                onClick={() => { setActiveModuleId(module.id); setView('module'); }}
                className="group p-8 rounded-2xl bg-white border border-border-subtle hover:border-primary transition-all cursor-pointer flex items-start gap-8"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${isCompleted ? 'bg-primary text-white border-primary' : 'bg-primary-subtle text-primary border-border-medium'}`}>
                  {isCompleted ? <CheckCircle2 size={28} /> : <PlayCircle size={28} />}
                </div>
                <div className="grow">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-serif font-bold tracking-tight group-hover:text-primary transition-colors">{module.title}</h3>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary-light px-2 py-1 rounded">{completedInModule}/{module.lessons.length}</span>
                  </div>
                  <p className="text-base text-editorial-muted mb-6 leading-relaxed font-serif italic line-clamp-2">{module.description}</p>
                  <div className="h-1 w-full bg-border-subtle rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-1000"
                      style={{ width: `${(completedInModule / module.lessons.length) * 100}%` }}
                    />
                  </div>
                </div>
                <ChevronRight className="text-border-medium group-hover:text-primary mt-1 shrink-0" size={24} />
              </motion.div>
            );
          })}
        </section>

        {/* Sidebar */}
        <aside className="space-y-8">
          <div className="p-8 rounded-3xl bg-primary text-white shadow-xl shadow-primary/20 bg-linear-to-br from-primary to-emerald-700">
            <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
              <Award size={24} className="text-accent" />
              Achievements
            </h3>
            <div className="space-y-4">
              <div className={`p-4 rounded-2xl border flex items-center gap-3 transition-opacity ${progress.enrolled ? 'border-white/20 bg-white/10' : 'border-white/5 opacity-40'}`}>
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">New Recruit</p>
                  <p className="text-xs text-white/70">Enrolled in the course</p>
                </div>
              </div>
              <div className={`p-4 rounded-2xl border flex items-center gap-3 transition-opacity ${progress.completedLessons.length >= 1 ? 'border-white/20 bg-white/10' : 'border-white/5 opacity-40'}`}>
                <div className="w-10 h-10 rounded-full bg-secondary text-primary flex items-center justify-center shrink-0">
                  <PlayCircle size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">First Step</p>
                  <p className="text-xs text-white/70">Completed your first lesson</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <h3 className="text-lg font-serif font-bold mb-4">Upcoming Goals</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-2 h-2 rounded-full bg-primary" />
                Finish Module 1 Quiz
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-600">
                <div className="w-2 h-2 rounded-full bg-slate-300" />
                Start Cell Structure Lab
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState('home');
  const [activeModuleId, setActiveModuleId] = useState('m1');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [progress, setProgress] = useState<UserProgress>({
    enrolled: false,
    completedLessons: [],
    quizScores: {}
  });

  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);

  // Persist progress to local storage (simple mock for this applet)
  useEffect(() => {
    const saved = localStorage.getItem('bioSphereProgress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('bioSphereProgress', JSON.stringify(progress));
  }, [progress]);

  const handleEnroll = () => {
    setProgress(prev => ({ ...prev, enrolled: true }));
    setView('dashboard');
  };

  const activeModule = COURSE_MODULES.find(m => m.id === activeModuleId) || COURSE_MODULES[0];
  const activeLesson = activeModule.lessons.find(l => l.id === activeLessonId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar 
        view={view} 
        setView={setView} 
        isEnrolled={progress.enrolled}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
      />

      <main className="flex-grow transition-all duration-300">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <HomePage onEnroll={handleEnroll} />
            </motion.div>
          )}

          {view === 'dashboard' && progress.enrolled && (
            <motion.div key="dashboard" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Dashboard 
                progress={progress} 
                activeModuleId={activeModuleId} 
                setActiveModuleId={setActiveModuleId}
                setView={setView}
              />
            </motion.div>
          )}

          {view === 'module' && !activeLessonId && !showQuiz && (
            <motion.div key="module" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-24 pb-16 max-w-4xl mx-auto px-4">
              <button 
                onClick={() => setView('dashboard')}
                className="mb-8 text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all"
              >
                <ArrowRight className="rotate-180" size={16} />
                Back to Dashboard
              </button>
              
              <div className="mb-12">
                <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary-light px-3 py-1 rounded-full mb-4 inline-block">
                  Module Content
                </span>
                <h1 className="text-4xl font-serif font-bold mb-4">{activeModule.title}</h1>
                <p className="text-lg text-slate-600 leading-relaxed">{activeModule.description}</p>
              </div>

              <div className="space-y-4">
                {activeModule.lessons.map((lesson, idx) => {
                  const isCompleted = progress.completedLessons.includes(lesson.id);
                  return (
                    <div 
                      key={lesson.id} 
                      className={`p-6 rounded-3xl border transition-all flex items-center gap-6 ${isCompleted ? 'bg-slate-50 border-slate-100' : 'bg-white border-slate-200 hover:border-primary shadow-sm'}`}
                    >
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0 font-bold text-slate-400">
                        {idx + 1}
                      </div>
                      <div className="grow">
                        <h4 className={`text-lg font-bold ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{lesson.title}</h4>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock size={12} /> {lesson.duration}
                          </span>
                          {isCompleted && (
                            <span className="text-xs text-primary font-bold flex items-center gap-1">
                              <CheckCircle2 size={12} /> Completed
                            </span>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${isCompleted ? 'bg-slate-200 text-slate-500' : 'bg-primary text-white hover:bg-primary/90'}`}
                      >
                        {isCompleted ? 'Review' : 'Start'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Quiz Call to Action */}
              <div className="mt-12 p-8 rounded-[2.5rem] bg-linear-to-br from-primary to-emerald-800 text-white shadow-xl shadow-primary/20 flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-2">Ready to test your knowledge?</h3>
                  <p className="opacity-80">Complete the module quiz to unlock your first badge.</p>
                </div>
                <button 
                  onClick={() => setShowQuiz(true)}
                  className="px-10 py-4 bg-accent text-white rounded-2xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Zap size={20} />
                  Start Module Quiz
                </button>
              </div>
            </motion.div>
          )}

          {activeLessonId && activeLesson && (
            <motion.div key="lesson-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LessonView 
                lesson={activeLesson}
                isCompleted={progress.completedLessons.includes(activeLesson.id)}
                onBack={() => setActiveLessonId(null)}
                onComplete={(id) => setProgress(prev => ({ ...prev, completedLessons: [...prev.completedLessons, id] }))}
              />
            </motion.div>
          )}

          {showQuiz && (
            <motion.div key="quiz-view" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
               <div className="w-full max-w-2xl">
                 <Quiz 
                   questions={MODULE_QUIZZES[activeModuleId] || MODULE_QUIZZES['m1']}
                   onClose={() => setShowQuiz(false)}
                   onComplete={(score) => {
                     setProgress(prev => ({ ...prev, quizScores: { ...prev.quizScores, [activeModuleId]: score } }));
                     setShowQuiz(false);
                     setView('dashboard');
                   }}
                 />
               </div>
            </motion.div>
          )}

          {view === 'syllabus' && (
            <motion.div key="syllabus" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-24 pb-16 max-w-4xl mx-auto px-4">
              <h1 className="text-5xl font-serif font-bold mb-8">Course Syllabus</h1>
              <div className="grid md:grid-cols-2 gap-12 mb-16">
                 <div>
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Course Objectives</h4>
                    <ul className="space-y-4">
                       <li className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                          <span className="text-slate-600">Trace the flow of energy through biological levels.</span>
                       </li>
                       <li className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                          <span className="text-slate-600">Analyze how genetic mutation drives evolutionary change.</span>
                       </li>
                    </ul>
                 </div>
                 <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <h4 className="font-serif font-bold text-lg mb-4">Required Materials</h4>
                    <p className="text-sm text-slate-500 italic">No textbook purchase required. All digital resources are included in the course fee.</p>
                 </div>
              </div>
              <div className="space-y-12">
                {COURSE_MODULES.map((module, idx) => (
                  <div key={module.id} className="relative pl-12 border-l-2 border-primary/20 py-2">
                    <div className="absolute left-[-13px] top-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold">
                      {idx + 1}
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-2">{module.title}</h3>
                    <p className="text-slate-600 mb-4">{module.description}</p>
                    <ul className="space-y-2">
                      {module.lessons.map(lesson => (
                        <li key={lesson.id} className="text-sm font-medium text-slate-500 bg-slate-100/50 px-4 py-2 rounded-xl flex justify-between">
                          {lesson.title}
                          <span className="opacity-60">{lesson.duration}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'instructor' && (
            <motion.div key="instructor" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-24 pb-16 max-w-5xl mx-auto px-4">
               <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
                  <div className="sticky top-32">
                     <div className="aspect-square rounded-[3rem] bg-slate-200 overflow-hidden mb-8 shadow-xl">
                        <div className="w-full h-full bg-linear-to-tr from-primary/20 to-primary/5 flex items-center justify-center text-primary/40">
                           <User size={120} strokeWidth={1} />
                        </div>
                     </div>
                     <div className="flex gap-4">
                        {INSTRUCTOR_DATA.stats.map((s, i) => (
                          <div key={i} className="bg-white p-3 rounded-2xl border border-slate-100 flex flex-col items-center flex-1">
                             <span className="font-bold text-sm text-primary">{s.split(' ')[0]}</span>
                             <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">{s.split(' ')[1]}</span>
                          </div>
                        ))}
                     </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-primary uppercase tracking-widest mb-4 inline-block">Course Faculty</span>
                    <h1 className="text-5xl font-serif font-bold mb-4">{INSTRUCTOR_DATA.name}</h1>
                    <p className="text-xl font-medium text-slate-400 mb-10">{INSTRUCTOR_DATA.role}</p>
                    <div className="prose prose-slate prose-lg mb-12">
                       <p className="text-xl text-slate-600 leading-relaxed italic border-l-4 border-primary/20 pl-6 mb-8">
                         "Teaching biology isn't just about cells and systems; it's about helping students realize their own connection to the vast web of life on this planet."
                       </p>
                       <p className="text-lg text-slate-600 leading-relaxed">
                         {INSTRUCTOR_DATA.bio}
                       </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                       <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                          <h4 className="font-serif font-bold text-lg mb-4 flex items-center gap-2">
                             <Target className="text-primary" size={20} />
                             Philosophy
                          </h4>
                          <p className="text-sm text-slate-600">Focused on active learning, visual storytelling, and connecting academic concepts to real-world medical and ecological challenges.</p>
                       </div>
                       <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                          <h4 className="font-serif font-bold text-lg mb-4 flex items-center gap-2">
                             <Star className="text-accent" size={20} />
                             Accolades
                          </h4>
                          <p className="text-sm text-slate-600">Recipient of the National Science Foundation Grant for biology accessibility and the University Teaching Excellence Award.</p>
                       </div>
                    </div>
                  </div>
               </div>
            </motion.div>
          )}

          {view === 'enroll' && (
             <motion.div key="enroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-24 pb-16 max-w-xl mx-auto px-4 text-center">
                <div className="w-20 h-20 bg-primary-light rounded-3xl flex items-center justify-center text-primary mx-auto mb-8 shadow-inner">
                  <GraduationCap size={40} />
                </div>
                <h1 className="text-4xl font-serif font-bold mb-4">Start Your Bio-Journey</h1>
                <p className="text-slate-600 mb-10">Join 2,400+ students mastering the science of life this semester. No prior experience required.</p>
                <div className="space-y-4">
                  <button 
                    onClick={handleEnroll}
                    className="w-full py-4 bg-primary text-white rounded-2xl text-xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
                  >
                    Enroll Now (Free)
                  </button>
                  <p className="text-xs text-slate-400">By enrolling, you agree to our Terms of Curiosity.</p>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center text-white">
              <BookOpen size={14} />
            </div>
            <span className="font-serif font-bold text-lg text-primary">BioSphere</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Research</a>
          </div>
          <p className="text-sm text-slate-400">© 2026 BioSphere Academy</p>
        </div>
      </footer>
    </div>
  );
}
