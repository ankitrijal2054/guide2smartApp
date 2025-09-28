/**
 * Global state management using Zustand
 * Handles study context, AI-generated content, and loading states
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StudyContext, SummarySection, Flashcard, MCQ, UploadedFile, LoadingState } from '@/types';

type Store = {
  // Study data
  study: StudyContext;
  summaries: SummarySection[];
  flashcards: Flashcard[];
  quiz: MCQ[];
  
  // UI state
  loading: LoadingState;
  currentStep: number;
  
  // Actions
  setStudy: (s: Partial<StudyContext>) => void;
  setFiles: (files: UploadedFile[]) => void;
  setLoading: (l: Partial<LoadingState>) => void;
  setSummaries: (x: SummarySection[]) => void;
  setFlashcards: (x: Flashcard[]) => void;
  setQuiz: (x: MCQ[]) => void;
  setCurrentStep: (step: number) => void;
  markFlashcardKnown: (id: string, known: boolean) => void;
  resetAll: () => void;
};

export const useGuideStore = create<Store>()(
  persist(
    (set, get) => ({
      // Initial state
      study: { text: '', files: [] },
      summaries: [],
      flashcards: [],
      quiz: [],
      loading: { summarize: false, flashcards: false, quiz: false },
      currentStep: 1,
      
      // Actions
      setStudy: (s) => set((state) => ({ 
        study: { ...state.study, ...s } 
      })),
      
      setFiles: (files) => set((state) => ({ 
        study: { ...state.study, files } 
      })),
      
      setLoading: (l) => set((state) => ({ 
        loading: { ...state.loading, ...l } 
      })),
      
      setSummaries: (summaries) => set({ summaries }),
      
      setFlashcards: (flashcards) => set({ flashcards }),
      
      setQuiz: (quiz) => set({ quiz }),
      
      setCurrentStep: (currentStep) => set({ currentStep }),
      
      markFlashcardKnown: (id, known) => set((state) => ({
        flashcards: state.flashcards.map(card =>
          card.id === id ? { ...card, known } : card
        )
      })),
      
      resetAll: () => set({ 
        study: { text: '', files: [] }, 
        summaries: [], 
        flashcards: [], 
        quiz: [],
        currentStep: 1
      })
    }),
    {
      name: 'guide2smart-storage',
      partialize: (state) => ({
        study: state.study,
        summaries: state.summaries,
        flashcards: state.flashcards,
        quiz: state.quiz,
        currentStep: state.currentStep
      })
    }
  )
);