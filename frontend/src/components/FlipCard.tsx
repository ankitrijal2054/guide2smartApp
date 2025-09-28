/**
 * Animated flip card component for flashcards
 * Interactive card with smooth 3D flip animations
 */

import { useState } from "react";
import { RotateCcw, Check, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Flashcard } from "@/types";
import { cn } from "@/lib/utils";

interface FlipCardProps {
  flashcard: Flashcard;
  onMarkKnown: (id: string, known: boolean) => void;
  className?: string;
}

export function FlipCard({ flashcard, onMarkKnown, className }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleMarkKnown = (known: boolean) => {
    onMarkKnown(flashcard.id, known);
    setIsFlipped(false); // Reset to question side
  };

  return (
    <div className={cn("perspective-1000", className)}>
      <div
        className={cn(
          "relative w-full h-64 transition-transform duration-500 transform-style-preserve-3d cursor-pointer",
          isFlipped && "rotate-y-180"
        )}
        onClick={handleFlip}
      >
        {/* Front Side (Question) */}
        <Card className="absolute inset-0 w-full h-full backface-hidden border-2 border-primary/20 hover:border-primary/40 transition-colors">
          <CardContent className="flex flex-col justify-between h-full p-6">
            <div className="flex justify-between items-start mb-4">
              <Badge variant="outline" className="text-xs">
                {flashcard.sourceLabel}
              </Badge>
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
            </div>
            
            <div className="flex-1 flex items-center justify-center">
              <p className="text-lg font-medium text-center leading-relaxed">
                {flashcard.q}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Click to reveal answer
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Back Side (Answer) */}
        <Card className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 border-2 border-success/20 hover:border-success/40 transition-colors">
          <CardContent className="flex flex-col justify-between h-full p-6">
            <div className="flex justify-between items-start mb-4">
              <Badge variant="outline" className="text-xs">
                Answer
              </Badge>
              <div className={cn(
                "w-3 h-3 rounded-full",
                flashcard.known === true && "bg-success",
                flashcard.known === false && "bg-destructive",
                flashcard.known === undefined && "bg-muted"
              )} />
            </div>
            
            <div className="flex-1 flex items-center justify-center">
              <p className="text-base text-center leading-relaxed">
                {flashcard.a}
              </p>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-destructive/50 hover:bg-destructive hover:text-destructive-foreground"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMarkKnown(false);
                }}
              >
                <X className="w-4 h-4 mr-1" />
                Don't Know
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 border-success/50 hover:bg-success hover:text-success-foreground"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMarkKnown(true);
                }}
              >
                <Check className="w-4 h-4 mr-1" />
                Know It
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}