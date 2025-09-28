/**
 * Quiz page with interactive multiple choice questions and results
 * Features difficulty selection and performance tracking
 */

import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { RotateCcw, Brain, FileText, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizResults } from "@/components/QuizResults";
import { StudyMethodSelectionModal } from "@/components/StudyMethodSelectionModal";
import { useGuideStore } from "@/store/useGuideStore";
import { generateQuiz } from "@/lib/mockApi";
import type { QuizDifficulty } from "@/types";

interface QuizAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

export default function Quiz() {
  const navigate = useNavigate();
  const { 
    study, 
    quiz, 
    loading, 
    setLoading, 
    setQuiz,
    setStudy,
    setSummaries,
    setFlashcards
  } = useGuideStore();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showDifficultyModal, setShowDifficultyModal] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<QuizDifficulty>('medium');
  const [showMethodSelectionModal, setShowMethodSelectionModal] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);

  const handleGenerateQuiz = useCallback(async () => {
    try {
      setLoading({ quiz: true });
      const result = await generateQuiz(study);
      setQuiz(result);
      setShowDifficultyModal(false);
    } catch (error) {
      console.error('Failed to generate quiz:', error);
    } finally {
      setLoading({ quiz: false });
    }
  }, [study, setLoading, setQuiz]);

  // Generate quiz if not already available
  useEffect(() => {
    if (quiz.length === 0 && !loading.quiz) {
      const hasStudyMaterial = study.files.length > 0 || (study.text && study.text.trim().length > 0);
      
      if (hasStudyMaterial) {
        setShowDifficultyModal(true);
      } else {
        navigate('/studyprep', { state: { from: 'Quiz' } });
      }
    }
  }, [quiz.length, loading.quiz, study, navigate]);

  const handleDifficultySelect = (difficulty: QuizDifficulty) => {
    setSelectedDifficulty(difficulty);
    handleGenerateQuiz();
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    
    // Show result after a brief delay
    setTimeout(() => {
      setShowResult(true);
    }, 200);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const currentQuestion = quiz[currentQuestionIndex];
      const isCorrect = selectedAnswer === currentQuestion.correctIndex;
      
      const newAnswer: QuizAnswer = {
        questionId: currentQuestion.id,
        selectedAnswer,
        isCorrect
      };
      
      setAnswers([...answers, newAnswer]);
    }

    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRetryQuiz = () => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
  };

  const handleRegenerateQuiz = async () => {
    setQuiz([]); // Clear existing quiz
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
    setShowDifficultyModal(true);
  };

  const handleRestartConfirm = (confirmed: boolean) => {
    setShowRestartConfirm(false);
    if (confirmed) {
      setStudy({ files: [], text: "" });
      setSummaries([]);
      setFlashcards([]);
      setQuiz([]);
      navigate('/studyprep', { state: { from: 'Quiz' } });
    }
  };

  const handleBackToStudy = () => {
    navigate('/studyprep', { state: { from: 'Quiz' } });
  };

  if (loading.quiz) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Button
                variant="outline"
                onClick={() => navigate('/studyprep', { state: { from: 'Quiz' } })}
                className="flex items-center space-x-2 mb-6"
              >
                <span>Restart Study Prep</span>
              </Button>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Generating Quiz</h1>
            </div>

            {/* Loading State */}
            <div className="text-center py-20">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h2 className="text-xl font-semibold mb-2">Creating Your Quiz</h2>
              <p className="text-muted-foreground">
                Our AI is generating questions to test your understanding...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (quiz.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Button
              variant="outline"
              onClick={() => navigate('/studyprep', { state: { from: 'Quiz' } })}
              className="flex items-center space-x-2 mb-6"
            >
              <span>Restart Study Prep</span>
            </Button>
            
            <div className="text-center py-20">
              <h1 className="text-2xl font-bold mb-4">No Quiz Available</h1>
              <p className="text-muted-foreground mb-6">
                Please upload study materials first to generate a quiz.
              </p>
              <Button onClick={() => navigate('/studyprep', { state: { from: 'Quiz' } })}>
                Restart Study Prep
              </Button>
            </div>
          </div>
        </div>

        {/* Difficulty Selection Modal */}
        <Dialog open={showDifficultyModal} onOpenChange={setShowDifficultyModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Choose Quiz Difficulty</DialogTitle>
              <DialogDescription>
                Select the difficulty level for your quiz questions
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-3 mt-6">
              {[
                { level: 'easy' as QuizDifficulty, label: 'Easy', description: 'Basic concepts and definitions' },
                { level: 'medium' as QuizDifficulty, label: 'Medium', description: 'Moderate understanding required' },
                { level: 'hard' as QuizDifficulty, label: 'Hard', description: 'Advanced application and analysis' }
              ].map((option) => (
                <Button
                  key={option.level}
                  variant={selectedDifficulty === option.level ? "default" : "outline"}
                  className="w-full justify-start text-left h-auto p-4"
                  onClick={() => handleDifficultySelect(option.level)}
                >
                  <div>
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-muted-foreground">{option.description}</div>
                  </div>
                </Button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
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
              
              {!quizCompleted && (
                <Button
                  variant="outline"
                  onClick={() => setShowMethodSelectionModal(true)}
                  className="flex items-center space-x-2"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>Switch Method</span>
                </Button>
              )}
            </div>
            
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Quiz</h1>
              <p className="text-lg text-muted-foreground">
                Test your understanding with AI-generated questions
              </p>
            </div>
            
            {!quizCompleted && (
              <div className="flex space-x-2 mt-4">
                <Badge variant="secondary">
                  {selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}
                </Badge>
                
                <Button
                  variant="outline"
                  onClick={handleRegenerateQuiz}
                  className="flex items-center space-x-2"
                  disabled={loading.quiz}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>New Quiz</span>
                </Button>
              </div>
            )}
          </div>

          {/* Quiz Content */}
          {quizCompleted ? (
            <QuizResults
              questions={quiz}
              answers={answers}
              onRetry={handleRetryQuiz}
              onBackToStudy={handleBackToStudy}
            />
          ) : (
            <QuizQuestion
              question={quiz[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={quiz.length}
              selectedAnswer={selectedAnswer}
              showResult={showResult}
              onAnswerSelect={handleAnswerSelect}
              onNext={handleNext}
            />
          )}

          {/* Action Buttons (when quiz is not completed) */}
          {!quizCompleted && (
            <div className="border-t border-border pt-8 mt-12">
              <div className="text-center mb-6">
                <h2 className="text-xl font-semibold mb-2">Need a Break?</h2>
                <p className="text-muted-foreground">
                  Review your materials or practice with flashcards
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="outline"
                  onClick={() => navigate('/flashcards', { state: { from: 'Quiz' } })}
                  size="lg"
                  className="flex items-center space-x-2"
                >
                  <Brain className="w-5 h-5" />
                  <span>Practice Flashcards</span>
                </Button>
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/summary', { state: { from: 'Quiz' } })}
                  size="lg"
                  className="flex items-center space-x-2"
                >
                  <FileText className="w-5 h-5" />
                  <span>Review Summary</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Difficulty Selection Modal */}
      <Dialog open={showDifficultyModal} onOpenChange={setShowDifficultyModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Choose Quiz Difficulty</DialogTitle>
            <DialogDescription>
              Select the difficulty level for your quiz questions
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 mt-6">
            {[
              { level: 'easy' as QuizDifficulty, label: 'Easy', description: 'Basic concepts and definitions' },
              { level: 'medium' as QuizDifficulty, label: 'Medium', description: 'Moderate understanding required' },
              { level: 'hard' as QuizDifficulty, label: 'Hard', description: 'Advanced application and analysis' }
            ].map((option) => (
              <Button
                key={option.level}
                variant={selectedDifficulty === option.level ? "default" : "outline"}
                className="w-full justify-start text-left h-auto p-4"
                onClick={() => handleDifficultySelect(option.level)}
              >
                <div>
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-muted-foreground">{option.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Study Method Selection Modal */}
      <StudyMethodSelectionModal
        open={showMethodSelectionModal}
        onOpenChange={(open, options) => {
          if (!open && !options?.continued) {
            // This will be handled by the modal's internal confirmation
          }
          setShowMethodSelectionModal(open);
        }}
        onNavigateToSummary={() => navigate('/summary', { state: { from: 'Quiz' } })}
        onNavigateToFlashcards={() => navigate('/flashcards', { state: { from: 'Quiz' } })}
        onNavigateToQuiz={() => navigate('/quiz', { state: { from: 'Quiz' } })}
        onExit={() => navigate('/', { state: { from: 'Quiz' } })}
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