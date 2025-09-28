/**
 * Quiz question component with multiple choice options
 * Interactive question display with selection and feedback
 */

import { useState } from "react";
import { CheckCircle, XCircle, Circle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { MCQ } from "@/types";
import { cn } from "@/lib/utils";

interface QuizQuestionProps {
  question: MCQ;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  showResult: boolean;
  onAnswerSelect: (answerIndex: number) => void;
  onNext: () => void;
  className?: string;
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  showResult,
  onAnswerSelect,
  onNext,
  className
}: QuizQuestionProps) {
  const isCorrect = selectedAnswer === question.correctIndex;

  const getOptionStyle = (optionIndex: number) => {
    if (!showResult) {
      return selectedAnswer === optionIndex
        ? "border-primary bg-primary/10 text-primary"
        : "border-border hover:border-primary/50 hover:bg-accent";
    }

    // Show results
    if (optionIndex === question.correctIndex) {
      return "border-success bg-success/10 text-success";
    }
    
    if (selectedAnswer === optionIndex && selectedAnswer !== question.correctIndex) {
      return "border-destructive bg-destructive/10 text-destructive";
    }
    
    return "border-border text-muted-foreground";
  };

  const getOptionIcon = (optionIndex: number) => {
    if (!showResult) {
      return selectedAnswer === optionIndex ? (
        <CheckCircle className="w-5 h-5" />
      ) : (
        <Circle className="w-5 h-5" />
      );
    }

    // Show results
    if (optionIndex === question.correctIndex) {
      return <CheckCircle className="w-5 h-5" />;
    }
    
    if (selectedAnswer === optionIndex && selectedAnswer !== question.correctIndex) {
      return <XCircle className="w-5 h-5" />;
    }
    
    return <Circle className="w-5 h-5" />;
  };

  return (
    <Card className={cn("w-full max-w-2xl mx-auto", className)}>
      <CardHeader>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline">
            Question {questionNumber} of {totalQuestions}
          </Badge>
          <Badge variant="secondary">
            {question.topic}
          </Badge>
        </div>
        <CardTitle className="text-xl font-semibold leading-relaxed">
          {question.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Answer Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={cn(
                "w-full p-4 text-left border-2 rounded-lg transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                getOptionStyle(index),
                showResult && "cursor-default",
                !showResult && "hover:scale-[1.01]"
              )}
              onClick={() => !showResult && onAnswerSelect(index)}
              disabled={showResult}
            >
              <div className="flex items-center space-x-3">
                {getOptionIcon(index)}
                <span className="flex-1 font-medium">
                  {option}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Result Feedback */}
        {showResult && (
          <div className={cn(
            "p-4 rounded-lg border-2",
            isCorrect 
              ? "border-success bg-success/10 text-success" 
              : "border-destructive bg-destructive/10 text-destructive"
          )}>
            <div className="flex items-center space-x-2 mb-2">
              {isCorrect ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <XCircle className="w-5 h-5" />
              )}
              <span className="font-semibold">
                {isCorrect ? "Correct!" : "Incorrect"}
              </span>
            </div>
            {!isCorrect && (
              <p className="text-sm">
                The correct answer is: <strong>{question.options[question.correctIndex]}</strong>
              </p>
            )}
          </div>
        )}

        {/* Next Button */}
        {showResult && (
          <div className="flex justify-end pt-4">
            <Button onClick={onNext} size="lg">
              {questionNumber === totalQuestions ? "Finish Quiz" : "Next Question"}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}