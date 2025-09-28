/**
 * Quiz results component showing performance summary
 * Displays score, breakdown, and next actions
 */

import { Trophy, RotateCcw, BookOpen, Brain } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { MCQ } from "@/types";
import { cn } from "@/lib/utils";

interface QuizAnswer {
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
}

interface QuizResultsProps {
  questions: MCQ[];
  answers: QuizAnswer[];
  onRetry: () => void;
  onBackToStudy: () => void;
  className?: string;
}

export function QuizResults({ 
  questions, 
  answers, 
  onRetry, 
  onBackToStudy, 
  className 
}: QuizResultsProps) {
  const totalQuestions = questions.length;
  const correctAnswers = answers.filter(answer => answer.isCorrect).length;
  const score = Math.round((correctAnswers / totalQuestions) * 100);

  const getScoreColor = () => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreMessage = () => {
    if (score >= 90) return "Excellent! You've mastered this material.";
    if (score >= 80) return "Great job! You have a solid understanding.";
    if (score >= 70) return "Good work! A bit more practice would help.";
    if (score >= 60) return "Not bad! Some additional review is recommended.";
    return "Keep studying! More practice will improve your score.";
  };

  const getPerformanceIcon = () => {
    if (score >= 80) return <Trophy className="w-8 h-8 text-success" />;
    if (score >= 60) return <Brain className="w-8 h-8 text-warning" />;
    return <BookOpen className="w-8 h-8 text-destructive" />;
  };

  // Calculate topic-wise performance
  const topicPerformance = questions.reduce((acc, question, index) => {
    const topic = question.topic;
    const answer = answers[index];
    
    if (!acc[topic]) {
      acc[topic] = { correct: 0, total: 0 };
    }
    
    acc[topic].total++;
    if (answer.isCorrect) {
      acc[topic].correct++;
    }
    
    return acc;
  }, {} as Record<string, { correct: number; total: number }>);

  return (
    <div className={cn("w-full max-w-2xl mx-auto space-y-6", className)}>
      {/* Overall Score */}
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {getPerformanceIcon()}
          </div>
          <CardTitle className="text-3xl font-bold">
            Quiz Complete!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="space-y-2">
            <div className={cn("text-5xl font-bold", getScoreColor())}>
              {score}%
            </div>
            <p className="text-lg text-muted-foreground">
              {correctAnswers} out of {totalQuestions} correct
            </p>
          </div>
          
          <Progress value={score} className="w-full h-3" />
          
          <p className="text-base text-foreground mt-4">
            {getScoreMessage()}
          </p>
        </CardContent>
      </Card>

      {/* Topic Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Performance by Topic</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(topicPerformance).map(([topic, performance]) => {
              const topicScore = Math.round((performance.correct / performance.total) * 100);
              return (
                <div key={topic} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{topic}</span>
                    <Badge variant={topicScore >= 70 ? "default" : "secondary"}>
                      {performance.correct}/{performance.total}
                    </Badge>
                  </div>
                  <Progress value={topicScore} className="h-2" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={onRetry}
          className="flex-1 flex items-center justify-center space-x-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retry Quiz</span>
        </Button>
        <Button
          onClick={onBackToStudy}
          className="flex-1 flex items-center justify-center space-x-2"
        >
          <BookOpen className="w-4 h-4" />
          <span>Back to Study</span>
        </Button>
      </div>
    </div>
  );
}