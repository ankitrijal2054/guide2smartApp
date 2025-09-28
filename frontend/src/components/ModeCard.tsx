/**
 * Mode selection card for choosing study tools (Summary, Flashcards, Quiz)
 * Interactive cards with status indicators and descriptions
 */

import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ModeCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  status: "available" | "generated" | "loading";
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}

export function ModeCard({ 
  title, 
  description, 
  icon: Icon, 
  status, 
  onClick, 
  className, 
  disabled = false
}: ModeCardProps) {
  const isDisabled = status === "loading" || disabled;
  
  const getStatusConfig = () => {
    switch (status) {
      case "available":
        return {
          badge: "Ready",
          variant: "secondary" as const,
          buttonText: "Generate"
        };
      case "generated":
        return {
          badge: "Ready",
          variant: "default" as const,
          buttonText: "View"
        };
      case "loading":
        return {
          badge: "Generating...",
          variant: "outline" as const,
          buttonText: "Please wait"
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <Card 
      className={cn(
        "group cursor-pointer transition-all duration-200 hover:shadow-lg border-border/50",
        "hover:border-primary/50 hover:scale-[1.02] flex flex-col h-full",
        isDisabled && "opacity-75 cursor-not-allowed",
        className
      )}
      onClick={!isDisabled ? onClick : undefined}
    >
      <CardHeader className="pb-2 md:pb-4">
        <div className="flex items-center justify-between">
          <div className={cn(
            "w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center transition-colors",
            "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
          )}>
            <Icon className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <Badge variant={statusConfig.variant} className="text-xs">
            {statusConfig.badge}
          </Badge>
        </div>
        <CardTitle className="text-base md:text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      
      <CardContent className="pt-0 flex-1 flex flex-col">
        <CardDescription className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-4 leading-relaxed flex-1">
          {description}
        </CardDescription>
        
        <Button 
          variant={status === "generated" ? "default" : "outline"}
          size="sm" 
          className="w-full mt-auto"
          disabled={isDisabled}
          onClick={(e) => {
            e.stopPropagation();
            if (!isDisabled) onClick();
          }}
        >
          {status === "loading" && (
            <div className="w-3 h-3 md:w-4 md:h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
          )}
          {statusConfig.buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}