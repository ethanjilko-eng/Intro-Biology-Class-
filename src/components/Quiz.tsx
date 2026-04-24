/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, Award } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
  onClose: () => void;
}

export const Quiz = ({ questions, onComplete, onClose }: QuizProps) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === questions[currentIdx].correctAnswer;
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);
    
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const score = answers.filter(a => a).length;

  if (isFinished) {
    return (
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2.5rem] p-16 text-center shadow-2xl relative overflow-hidden border border-border-medium"
      >
        <div className="absolute top-0 left-0 right-0 h-2 bg-primary" />
        <div className="w-24 h-24 bg-primary-subtle text-primary border border-border-medium rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-sm">
          <Award size={48} />
        </div>
        <h2 className="text-4xl font-serif font-bold mb-6">Assessment Concluded</h2>
        <p className="text-xl text-editorial-muted mb-10 font-serif italic leading-relaxed">
          Final Analysis: <span className="text-primary font-bold not-italic">{score} out of {questions.length}</span> correct responses verified.
        </p>
        
        <div className="grid grid-cols-5 gap-3 mb-12 max-w-xs mx-auto">
          {answers.map((a, i) => (
            <div key={i} className={`h-1.5 rounded-full ${a ? 'bg-primary' : 'bg-red-400'}`} />
          ))}
        </div>

        <button 
          onClick={() => onComplete(score)}
          className="w-full py-5 bg-primary text-white rounded-xl text-xl font-bold shadow-xl shadow-primary/20 hover:bg-primary/95 transition-all"
        >
          Confirm & Record Results
        </button>
      </motion.div>
    );
  }

  const question = questions[currentIdx];

  return (
    <div className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-2xl relative overflow-hidden border border-border-medium">
      <div className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <span className="text-[10px] font-bold text-editorial-muted uppercase tracking-[0.2em]">Verification Inquiry {currentIdx + 1} / {questions.length}</span>
          <div className="h-1 w-32 bg-border-subtle rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-light leading-tight text-editorial-text italic">{question.question}</h2>
      </div>

      <div className="space-y-4 mb-16">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedOption(idx)}
            className={`w-full p-6 text-left rounded-2xl border-2 transition-all flex items-center justify-between group group/opt ${
              selectedOption === idx 
                ? 'border-primary bg-primary-subtle text-primary shadow-sm' 
                : 'border-border-subtle bg-white hover:border-border-medium text-editorial-muted'
            }`}
          >
            <span className={`font-serif text-lg ${selectedOption === idx ? 'not-italic font-bold' : 'italic'}`}>{option}</span>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors shadow-inner ${selectedOption === idx ? 'border-primary bg-primary text-white' : 'border-border-subtle bg-editorial-bg'}`}>
              {selectedOption === idx && <CheckCircle2 size={16} />}
              {selectedOption !== idx && <div className="w-2 h-2 rounded-full bg-border-subtle group-hover/opt:bg-primary/20 transition-colors" />}
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center pt-8 border-t border-border-subtle">
        <button 
          onClick={onClose}
          className="text-[10px] uppercase font-bold tracking-widest text-red-500 hover:text-red-700 transition-colors"
        >
          Terminate Session
        </button>
        <button
          onClick={handleNext}
          disabled={selectedOption === null}
          className={`group px-12 py-5 rounded-xl text-lg font-bold flex items-center gap-3 transition-all ${
            selectedOption !== null 
              ? 'bg-primary text-white shadow-xl shadow-primary/20 active:scale-95' 
              : 'bg-primary-subtle text-primary/40 cursor-not-allowed border border-border-subtle'
          }`}
        >
          {currentIdx === questions.length - 1 ? 'Conclude Assessment' : 'Proceed to Next'}
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
