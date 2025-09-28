/**
 * Study Prep page - main workflow for uploading materials and choosing study modes
 * Handles the complete study preparation flow with step tracking
 */

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ContextDialog } from "@/components/ContextDialog";
import { StudyMethodSelectionModal } from "@/components/StudyMethodSelectionModal";
import { useGuideStore } from "@/store/useGuideStore";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function StudyPrep() {
  const navigate = useNavigate();
  const {
    study,
    loading,
    setCurrentStep,
  } = useGuideStore();

  const [showContextDialog, setShowContextDialog] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [hasStudyMaterial, setHasStudyMaterial] = useState(false);
  const [showMethodSelectionModal, setShowMethodSelectionModal] = useState(false);

  useEffect(() => {
    if (!hasStudyMaterial) {
      setShowContextDialog(true);
      setCurrentStep(1);
    } else {
      setCurrentStep(2);
    }
  }, [hasStudyMaterial, setCurrentStep]);

  const handleContextContinue = () => {
    setHasStudyMaterial(true);
    setShowMethodSelectionModal(true);
  };

  const handleBackToSource = () => {
    setShowContextDialog(true);
    setCurrentStep(1);
    setHasStudyMaterial(false);
  };

  const handleContextDialogOpenChange = (
    open: boolean,
    options?: { continued?: boolean }
  ) => {
    if (!open && !options?.continued) {
      setShowExitConfirm(true);
    } else {
      setShowContextDialog(open);
    }
  };

  const handleExitConfirm = (confirmed: boolean) => {
    setShowExitConfirm(false);
    if (confirmed) {
      setShowContextDialog(false);
      setHasStudyMaterial(false);
      useGuideStore.getState().setStudy({ files: [], text: "" });
      navigate("/", { state: { from: 'StudyPrep' } });
    } else {
      setShowContextDialog(true);
    }
  };

  return (
    <div className="min-h-screen w-full relative bg-background overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none select-none w-full h-full">
        <img
          src="/doodle.png"
          alt="Study Doodle Background"
          className="w-full h-full object-cover"
          style={{ opacity: 0.15 }}
        />
      </div>
      {/* Popups */}
      <div className="relative z-10">
        <ContextDialog
          open={showContextDialog}
          onOpenChange={handleContextDialogOpenChange}
          onContinue={handleContextContinue}
        />

        {/* Study Method Selection Modal */}
        <StudyMethodSelectionModal
          open={showMethodSelectionModal}
          onOpenChange={(open, options) => {
            setShowMethodSelectionModal(open);
          }}
          onNavigateToSummary={() => navigate('/summary', { state: { from: 'StudyPrep' } })}
          onNavigateToFlashcards={() => navigate('/flashcards', { state: { from: 'StudyPrep' } })}
          onNavigateToQuiz={() => navigate('/quiz', { state: { from: 'StudyPrep' } })}
          onExit={() => navigate('/', { state: { from: 'StudyPrep' } })}
          onChangeSource={handleBackToSource}
          requireConfirmation={true}
        />

        {/* Exit Confirmation Dialog */}
        <Dialog
          open={showExitConfirm}
          onOpenChange={() => handleExitConfirm(false)}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Are you sure you want to exit study prep?
              </DialogTitle>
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
      </div>
    </div>
  );
}