/**
 * Summary section card component for displaying AI-generated summaries
 * Expandable card with TL;DR and bullet points
 */

import { useState } from "react";
import { ChevronDown, ChevronUp, BookOpen, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import type { SummarySection } from "@/types";
import { cn } from "@/lib/utils";

interface SummarySectionCardProps {
  section: SummarySection;
  className?: string;
}

export function SummarySectionCard({ section, className }: SummarySectionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card className={cn("group hover:shadow-md transition-all duration-200", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">
                {section.sourceLabel}
              </CardTitle>
              <Badge variant="secondary" className="text-xs mt-1">
                Summary
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* TL;DR Section */}
        <div className="p-4 bg-accent/50 rounded-lg border border-border/50">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">TL;DR</span>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {section.tldr}
          </p>
        </div>

        {/* Expandable Details */}
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between p-0 h-auto hover:bg-transparent"
            >
              <span className="text-sm font-medium text-foreground">
                Key Points ({section.bullets.length})
              </span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </Button>
          </CollapsibleTrigger>
          
          <CollapsibleContent className="mt-3">
            <ul className="space-y-3">
              {section.bullets.map((bullet, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-sm text-foreground leading-relaxed">
                    {bullet}
                  </p>
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  );
}