/**
 * Summary page displaying AI-generated summaries with navigation to other study modes
 * Shows structured content with TL;DR and bullet points
 */

import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Target, RotateCcw, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { SummarySectionCard } from "@/components/SummarySectionCard";
import { StudyMethodSelectionModal } from "@/components/StudyMethodSelectionModal";
import { useGuideStore } from "@/store/useGuideStore";
import { summarize } from "@/lib/mockApi";

export default function Summary() {
  const navigate = useNavigate();
  const { 
    study, 
    summaries, 
    loading, 
    setLoading, 
    setSummaries,
    setStudy,
    setFlashcards,
    setQuiz
  } = useGuideStore();

  const [showMethodSelectionModal, setShowMethodSelectionModal] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const handleGenerateSummary = useCallback(async () => {
    try {
      setLoading({ summarize: true });
      const result = await summarize(study);
      setSummaries(result);
    } catch (error) {
      console.error('Failed to generate summary:', error);
    } finally {
      setLoading({ summarize: false });
    }
  }, [study, setLoading, setSummaries]);

  // Generate summaries if not already available
  useEffect(() => {
    if (summaries.length === 0 && !loading.summarize) {
      const hasStudyMaterial = study.files.length > 0 || (study.text && study.text.trim().length > 0);
      
      if (hasStudyMaterial) {
        handleGenerateSummary();
      } else {
        navigate('/studyprep', { state: { from: 'Summary' } });
      }
    }
  }, [summaries.length, loading.summarize, study, navigate, handleGenerateSummary]);

  const handleRestartConfirm = (confirmed: boolean) => {
    setShowRestartConfirm(false);
    if (confirmed) {
      setStudy({ files: [], text: "" });
      setSummaries([]);
      setFlashcards([]);
      setQuiz([]);
      navigate('/studyprep', { state: { from: 'Summary' } });
    }
  };

  const handleRegenerateSummary = async () => {
    setSummaries([]); // Clear existing summaries
    await handleGenerateSummary();
  };

  if (loading.summarize) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Button
                variant="outline"
                onClick={() => navigate('/studyprep', { state: { from: 'Summary' } })}
                className="flex items-center space-x-2 mb-6"
              >
                <span>Restart Study Prep</span>
              </Button>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Generating Summary</h1>
            </div>

            {/* Loading State */}
            <div className="text-center py-20">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h2 className="text-xl font-semibold mb-2">Processing Your Content</h2>
              <p className="text-muted-foreground">
                Our AI is analyzing your materials and creating structured summaries...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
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
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Summary</h1>
              <p className="text-lg text-muted-foreground">
                AI-generated summaries of your study materials
              </p>
            </div>
            
            <div className="flex items-center gap-2 mt-4">
              <Button
                variant="outline"
                onClick={handleRegenerateSummary}
                className="flex items-center space-x-2"
                disabled={loading.summarize}
              >
                <RotateCcw className="w-4 h-4" />
                <span>Regenerate</span>
              </Button>
            </div>
          </div>

          {/* Summary Content */}
          <div className="space-y-6 mb-12">
            {summaries.map((section, index) => (
              <div 
                key={`${section.sourceId}-${index}`}
                className="scroll-animate" 
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SummarySectionCard section={section} />
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="border-t border-border pt-8">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Continue Studying</h2>
              <p className="text-muted-foreground">
                Ready to practice? Try flashcards or take a quiz to test your understanding
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/flashcards', { state: { from: 'Summary' } })}
                size="lg"
                className="flex items-center space-x-2"
              >
                <Brain className="w-5 h-5" />
                <span>Practice with Flashcards</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => navigate('/quiz', { state: { from: 'Summary' } })}
                size="lg"
                className="flex items-center space-x-2"
              >
                <Target className="w-5 h-5" />
                <span>Take a Quiz</span>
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
        onNavigateToSummary={() => navigate('/summary', { state: { from: 'Summary' } })}
        onNavigateToFlashcards={() => navigate('/flashcards', { state: { from: 'Summary' } })}
        onNavigateToQuiz={() => navigate('/quiz', { state: { from: 'Summary' } })}
        onExit={() => navigate('/', { state: { from: 'Summary' } })}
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