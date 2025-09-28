/**
 * Modal for selecting study method (Summary, Flashcards, Quiz)
 * Used after uploading material or when switching methods
 */

import { useState } from "react";
import { FileText, Brain, Target, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { ModeCard } from "@/components/ModeCard";
import { Button } from "@/components/ui/button";
import { useGuideStore } from "@/store/useGuideStore";
import { summarize, generateFlashcards, generateQuiz } from "@/lib/mockApi";

interface StudyMethodSelectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean, options?: {continued?: boolean}) => void;
  onMethodSelected?: () => void;
  onNavigateToSummary?: () => void;
  onNavigateToFlashcards?: () => void;
  onNavigateToQuiz?: () => void;
  onExit?: () => void;
  onChangeSource?: () => void;
  requireConfirmation?: boolean;
}

export function StudyMethodSelectionModal({ 
  open, 
  onOpenChange, 
  onMethodSelected,
  onNavigateToSummary,
  onNavigateToFlashcards,
  onNavigateToQuiz,
  onExit,
  onChangeSource,
  requireConfirmation = false
}: StudyMethodSelectionModalProps) {
  // Determine current method from location
  let currentMethod: 'summary' | 'flashcards' | 'quiz' | null = null;
  if (typeof window !== 'undefined' && window.location.pathname) {
    if (window.location.pathname.includes('summary')) currentMethod = 'summary';
    else if (window.location.pathname.includes('flashcards')) currentMethod = 'flashcards';
    else if (window.location.pathname.includes('quiz')) currentMethod = 'quiz';
  }
  const {
    study,
    summaries,
    flashcards,
    quiz,
    loading,
    setLoading,
    setSummaries,
    setFlashcards,
    setQuiz
  } = useGuideStore();

  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const handleOpenChange = (open: boolean, options?: {continued?: boolean}) => {
    if (!open && !options?.continued) {
      if (requireConfirmation) {
        setShowExitConfirm(true);
      } else {
        onOpenChange(open, options);
      }
    } else {
      onOpenChange(open, options);
    }
  };

  const handleExitConfirm = (confirmed: boolean) => {
    setShowExitConfirm(false);
    if (confirmed) {
      onOpenChange(false);
      onExit?.();
    } else {
      // Keep the modal open
    }
  };

  const getStudyModeStatus = (mode: 'summary' | 'flashcards' | 'quiz') => {
    switch (mode) {
      case 'summary':
        if (loading.summarize) return 'loading';
        return summaries.length > 0 ? 'generated' : 'available';
      case 'flashcards':
        if (loading.flashcards) return 'loading';
        return flashcards.length > 0 ? 'generated' : 'available';
      case 'quiz':
        if (loading.quiz) return 'loading';
        return quiz.length > 0 ? 'generated' : 'available';
    }
  };

  const handleGenerateSummary = async () => {
    if (summaries.length > 0) {
      onNavigateToSummary?.();
      return;
    }
    try {
      setLoading({ summarize: true });
      const result = await summarize(study);
      setSummaries(result);
      onOpenChange(false);
      onMethodSelected?.();
      onNavigateToSummary?.();
    } catch (error) {
      console.error('Failed to generate summary:', error);
    } finally {
      setLoading({ summarize: false });
    }
  };

  const handleGenerateFlashcards = async () => {
    if (flashcards.length > 0) {
      onNavigateToFlashcards?.();
      return;
    }
    try {
      setLoading({ flashcards: true });
      const result = await generateFlashcards(study);
      setFlashcards(result);
      onOpenChange(false);
      onMethodSelected?.();
      onNavigateToFlashcards?.();
    } catch (error) {
      console.error('Failed to generate flashcards:', error);
    } finally {
      setLoading({ flashcards: false });
    }
  };

  const handleGenerateQuiz = async () => {
    if (quiz.length > 0) {
      onNavigateToQuiz?.();
      return;
    }
    try {
      setLoading({ quiz: true });
      const result = await generateQuiz(study);
      setQuiz(result);
      onOpenChange(false);
      onMethodSelected?.();
      onNavigateToQuiz?.();
    } catch (error) {
      console.error('Failed to generate quiz:', error);
    } finally {
      setLoading({ quiz: false });
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-[95vw] sm:max-w-2xl md:max-w-4xl max-h-[90vh] overflow-y-auto border border-border rounded-lg p-2 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-xl md:text-2xl font-bold text-center">
              Choose Your Study Method
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">
              Select how you'd like to study your materials
            </DialogDescription>
          </DialogHeader>

          {onChangeSource && (
            <div className="flex justify-center mt-4">
              <Button
                variant="outline"
                onClick={() => {
                  onOpenChange(false);
                  onChangeSource();
                }}
                className="flex items-center space-x-2"
              >
                <Upload className="w-4 h-4" />
                <span>Change Source</span>
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 md:gap-6 mt-2 sm:mt-4 md:mt-6">
            <ModeCard
              title="Summary"
              description="Get structured summaries with key points and TL;DR sections to quickly understand the main concepts"
              icon={FileText}
              status={getStudyModeStatus('summary')}
              onClick={handleGenerateSummary}
              disabled={currentMethod === 'summary'}
            />

            <ModeCard
              title="Flashcards"
              description="Practice active recall with interactive flashcards to improve retention and memory"
              icon={Brain}
              status={getStudyModeStatus('flashcards')}
              onClick={handleGenerateFlashcards}
              disabled={currentMethod === 'flashcards'}
            />

            <ModeCard
              title="Quiz"
              description="Test your understanding with multiple-choice questions and get instant feedback"
              icon={Target}
              status={getStudyModeStatus('quiz')}
              onClick={handleGenerateQuiz}
              disabled={currentMethod === 'quiz'}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Exit Confirmation Dialog */}
      <Dialog open={showExitConfirm} onOpenChange={() => handleExitConfirm(false)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure you want to exit study prep?</DialogTitle>
            <DialogDescription>
              Your study materials will not be saved, and you'll return to the home screen.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => handleExitConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => handleExitConfirm(true)}
            >
              Exit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
