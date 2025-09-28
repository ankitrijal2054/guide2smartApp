/**
 * Core types for Guide2Smart application
 * Defines the main data structures used throughout the app
 */

export type UploadedFile = {
  id: string;
  name: string;
  type: 'pdf' | 'docx' | 'txt';
  size: number;
  preview?: string;
};

export type StudyContext = {
  text?: string;
  files: UploadedFile[];
};

export type SummarySection = {
  sourceId: string;
  sourceLabel: string;
  bullets: string[];
  tldr: string;
};

export type Flashcard = {
  id: string;
  q: string;
  a: string;
  sourceLabel: string;
  known?: boolean;
};

export type MCQ = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  topic: string;
};

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export type LoadingState = {
  summarize: boolean;
  flashcards: boolean;
  quiz: boolean;
};

export type StudyMode = 'summary' | 'flashcards' | 'quiz';

export type ThemeMode = 'light' | 'dark' | 'system';