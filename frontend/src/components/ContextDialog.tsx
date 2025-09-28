/**
 * Context dialog for choosing between uploading files or describing a topic
 * Modal with tabs for different input methods
 */

import { useState } from "react";
import { Upload, PenTool, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { UploadZone } from "./UploadZone";
import { useGuideStore } from "@/store/useGuideStore";

interface ContextDialogProps {
  open: boolean;
  onOpenChange: (open: boolean, options?: {continued?: boolean}) => void;
  onContinue: () => void;
}

export function ContextDialog({ open, onOpenChange, onContinue }: ContextDialogProps) {
  const { study, setStudy } = useGuideStore();
  const [activeTab, setActiveTab] = useState("upload");

  const canContinue = study.files.length > 0 || (study.text && study.text.trim().length > 0);

  const handleTextChange = (text: string) => {
    setStudy({ text });
  };

  const handleContinue = () => {
    if (canContinue) {
      onContinue();
      onOpenChange(false, { continued: true });
    }
  };

  return (
    <Dialog open={open} onOpenChange={(open) => {if (!open) onOpenChange(open, { continued: false}); else onOpenChange(open);}}>
      <DialogContent className="max-w-[95vw] sm:max-w-xl md:max-w-2xl max-h-[90vh] overflow-y-auto border border-border rounded-lg p-2 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            How would you like to start?
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            Choose your preferred method to provide study materials
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="upload" className="flex items-center space-x-2">
              <Upload className="w-4 h-4" />
              <span>Upload Files</span>
            </TabsTrigger>
            <TabsTrigger value="describe" className="flex items-center space-x-2">
              <PenTool className="w-4 h-4" />
              <span>Describe Topic</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-4 mt-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-semibold mb-2">Upload Your Study Materials</h3>
              <p className="text-sm text-muted-foreground">
                Upload PDFs, Word documents, or text files containing your study materials
              </p>
            </div>
            <UploadZone />
          </TabsContent>

          <TabsContent value="describe" className="space-y-4 mt-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-semibold mb-2">Describe Your Topic</h3>
              <p className="text-sm text-muted-foreground">
                Tell us what you want to study and we'll help create learning materials
              </p>
            </div>
            <div className="space-y-3">
              <Label htmlFor="topic-description">Topic Description</Label>
              <Textarea
                id="topic-description"
                placeholder="e.g., Introduction to Machine Learning, Ancient Roman History, Organic Chemistry Reactions..."
                value={study.text || ""}
                onChange={(e) => handleTextChange(e.target.value)}
                className="min-h-[120px] resize-none"
              />
              <p className="text-xs text-muted-foreground">
                Be as specific as possible to get the best results
              </p>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-between items-center pt-6 border-t">
          <div className="text-sm text-muted-foreground">
            {activeTab === "upload" && study.files.length > 0 && (
              <span>{study.files.length} file(s) selected</span>
            )}
            {activeTab === "describe" && study.text && (
              <span>{study.text.length} characters</span>
            )}
          </div>
          
          <Button
            onClick={handleContinue}
            disabled={!canContinue}
            className="flex items-center space-x-2"
          >
            <span>Continue</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}