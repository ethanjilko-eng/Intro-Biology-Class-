/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  content: string;
  moduleName?: string;
  completed?: boolean;
  keyConcept?: {
    title: string;
    description: string;
    items: string[];
  };
  interactiveCheckpoint?: {
    question: string;
    options: { name: string; correct: boolean }[];
    hint?: string;
  };
  contextualInsights?: {
    thinkAboutIt: string;
    clinicalLink: string;
  };
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface UserProgress {
  enrolled: boolean;
  completedLessons: string[]; // lesson IDs
  quizScores: Record<string, number>; // quiz ID -> score
}
