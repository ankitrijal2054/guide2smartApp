/**
 * Flashcards page with interactive flip cards and progress tracking
 * Provides spaced repetition practice with known/unknown marking
 */

import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Shuffle, RotateCcw, Target, FileText, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { FlipCard } from "@/components/FlipCard";
import { StudyMethodSelectionModal } from "@/components/StudyMethodSelectionModal";
import { useGuideStore } from "@/store/useGuideStore";
import { generateFlashcards } from "@/lib/mockApi";

export default function Flashcards() {
  const navigate = useNavigate();
  const { 
    study, 
    flashcards, 
    loading, 
    setLoading, 
    setFlashcards, 
    markFlashcardKnown,
    setStudy,
    setSummaries,
    setQuiz
  } = useGuideStore();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMethodSelectionModal, setShowMethodSelectionModal] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const handleGenerateFlashcards = useCallback(async () => {
    try {
      setLoading({ flashcards: true });
      const result = await generateFlashcards(study);
      setFlashcards(result);
    } catch (error) {
      console.error('Failed to generate flashcards:', error);
    } finally {
      setLoading({ flashcards: false });
    }
  }, [study, setLoading, setFlashcards]);

  // Generate flashcards if not already available
  useEffect(() => {
    if (flashcards.length === 0 && !loading.flashcards) {
      const hasStudyMaterial = study.files.length > 0 || (study.text && study.text.trim().length > 0);
      
      if (hasStudyMaterial) {
        handleGenerateFlashcards();
      } else {
        navigate('/studyprep', { state: { from: 'Flashcards' } });
      }
    }
  }, [flashcards.length, loading.flashcards, study, navigate, handleGenerateFlashcards]);

  const handleShuffle = () => {
    const shuffledCards = [...flashcards].sort(() => Math.random() - 0.5);
    setFlashcards(shuffledCards);
    setCurrentIndex(0);
  };

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleMarkKnown = (id: string, known: boolean) => {
    markFlashcardKnown(id, known);
  };

  const handleRegenerateFlashcards = async () => {
    setFlashcards([]); // Clear existing flashcards
    setCurrentIndex(0);
    await handleGenerateFlashcards();
  };

  const handleRestartConfirm = (confirmed: boolean) => {
    setShowRestartConfirm(false);
    if (confirmed) {
      setStudy({ files: [], text: "" });
      setSummaries([]);
      setFlashcards([]);
      setQuiz([]);
      navigate('/studyprep', { state: { from: 'Flashcards' } });
    }
  };

  // Calculate progress
  const totalCards = flashcards.length;
  const reviewedCards = flashcards.filter(card => card.known !== undefined).length;
  const knownCards = flashcards.filter(card => card.known === true).length;
  const progress = totalCards > 0 ? ((currentIndex + 1) / totalCards) * 100 : 0;

  if (loading.flashcards) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-6">
              <Button
                variant="outline"
                onClick={() => navigate('/studyprep', { state: { from: 'Flashcards' } })}
                className="flex items-center space-x-2 mb-6"
              >
                <span>Restart Study Prep</span>
              </Button>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Generating Flashcards</h1>
            </div>

            {/* Loading State */}
            <div className="text-center py-20">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h2 className="text-xl font-semibold mb-2">Creating Your Flashcards</h2>
              <p className="text-muted-foreground">
                Our AI is generating interactive flashcards from your materials...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (flashcards.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="outline"
              onClick={() => navigate('/studyprep', { state: { from: 'Flashcards' } })}
              className="flex items-center space-x-2 mb-6"
            >
              <span>Restart Study Prep</span>
            </Button>
            
            <div className="text-center py-20">
              <h1 className="text-2xl font-bold mb-4">No Flashcards Available</h1>
              <p className="text-muted-foreground mb-6">
                Please upload study materials first to generate flashcards.
              </p>
              <Button onClick={() => navigate('/studyprep', { state: { from: 'Flashcards' } })}>
                Back to Study Prep
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentCard = flashcards[currentIndex];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-6">
              <Button
                variant="outline"
                onClick={() => setShowRestartConfirm(true)}
                className="flex items-center space-x-2"
              >
                <span>Restart Study Prep</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setShowMethodSelectionModal(true)}
                className="flex items-center space-x-2"
              >
                <Shuffle className="w-4 h-4" />
                <span>Switch Method</span>
              </Button>
            </div>
            
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Flashcards</h1>
              <p className="text-lg text-muted-foreground">
                Practice active recall to improve retention
              </p>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <Button
                variant="outline"
                onClick={handleShuffle}
                className="flex items-center space-x-2"
              >
                <Shuffle className="w-4 h-4" />
                <span>Shuffle</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={handleRegenerateFlashcards}
                className="flex items-center space-x-2"
                disabled={loading.flashcards}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Regenerate</span>
              </Button>
            </div>
          </div>

          {/* Progress Section */}
          <div className="mb-6 p-6 bg-accent/30 rounded-2xl border border-border/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-semibold">Progress</h3>
                <p className="text-sm text-muted-foreground">
                  Card {currentIndex + 1} of {totalCards}
                </p>
              </div>
              
              <div className="flex space-x-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span className="text-sm">Known: {knownCards}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <XCircle className="w-4 h-4 text-destructive" />
                  <span className="text-sm">Review: {reviewedCards - knownCards}</span>
                </div>
              </div>
            </div>
            
            <Progress value={progress} className="h-2" />
          </div>

          {/* Flashcard */}
          <div className="mb-6">
            <FlipCard
              flashcard={currentCard}
              onMarkKnown={handleMarkKnown}
              className="mx-auto"
            />
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mb-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
            >
              Previous
            </Button>
            
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {totalCards}
            </span>
            
            <Button
              onClick={currentIndex === totalCards - 1 ? handleReset : handleNext}
            >
              {currentIndex === totalCards - 1 ? 'Restart' : 'Next'}
            </Button>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-border pt-8">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Continue Studying</h2>
              <p className="text-muted-foreground">
                Test your knowledge or review the summary
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/quiz', { state: { from: 'Flashcards' } })}
                size="lg"
                className="flex items-center space-x-2"
              >
                <Target className="w-5 h-5" />
                <span>Take a Quiz</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => navigate('/summary', { state: { from: 'Flashcards' } })}
                size="lg"
                className="flex items-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>Review Summary</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Study Method Selection Modal */}
      <StudyMethodSelectionModal
        open={showMethodSelectionModal}
        onOpenChange={(open, options) => {
          if (!open && !options?.continued) {
            // This will be handled by the modal's internal confirmation
          }
          setShowMethodSelectionModal(open);
        }}
        onNavigateToSummary={() => navigate('/summary', { state: { from: 'Flashcards' } })}
        onNavigateToFlashcards={() => navigate('/flashcards', { state: { from: 'Flashcards' } })}
        onNavigateToQuiz={() => navigate('/quiz', { state: { from: 'Flashcards' } })}
        onExit={() => navigate('/', { state: { from: 'Flashcards' } })}
        requireConfirmation={false}
      />

      {/* Restart Confirmation Dialog */}
      <Dialog open={showRestartConfirm} onOpenChange={setShowRestartConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Restart Study Prep?</DialogTitle>
            <DialogDescription>
              This will clear all your uploaded materials and study content. Are you sure you want to restart?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => handleRestartConfirm(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => handleRestartConfirm(true)}>
              Restart
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}