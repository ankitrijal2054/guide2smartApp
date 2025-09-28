/**
 * File upload component with drag & drop functionality
 * Supports multiple file types with validation and preview
 */

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, FileText, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { validateFiles, formatFileSize, getFileTypeIcon } from '@/lib/validators';
import { useGuideStore } from '@/store/useGuideStore';
import type { UploadedFile } from '@/types';
import { cn } from '@/lib/utils';

interface UploadZoneProps {
  className?: string;
}

export function UploadZone({ className }: UploadZoneProps) {
  const { study, setFiles } = useGuideStore();
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setError(null);
    
    const validation = validateFiles(acceptedFiles);
    if (!validation.ok) {
      setError(validation.reason || 'File validation failed');
      return;
    }

    // Convert Files to UploadedFile objects
    const newFiles: UploadedFile[] = acceptedFiles.map(file => ({
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      type: getFileType(file),
      size: file.size,
      preview: URL.createObjectURL(file)
    }));

    // Add to existing files
    const updatedFiles = [...study.files, ...newFiles];
    setFiles(updatedFiles);
  }, [study.files, setFiles]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc'],
      'text/plain': ['.txt']
    },
    multiple: true,
    maxSize: 20 * 1024 * 1024 // 20MB
  });

  const removeFile = (fileId: string) => {
    const updatedFiles = study.files.filter(file => file.id !== fileId);
    setFiles(updatedFiles);
  };

  const getFileType = (file: File): 'pdf' | 'docx' | 'txt' => {
    if (file.type === 'application/pdf') return 'pdf';
    if (file.type.includes('word') || file.name.endsWith('.docx') || file.name.endsWith('.doc')) return 'docx';
    return 'txt';
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200",
          isDragActive
            ? "border-primary bg-primary-light/50"
            : "border-border hover:border-primary/50 hover:bg-accent/50"
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center space-y-4">
          <div className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center",
            isDragActive ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground"
          )}>
            <Upload className="w-8 h-8" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {isDragActive ? 'Drop files here' : 'Upload your study materials'}
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              Drag & drop files here, or click to browse
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Supports PDF, DOCX, TXT files up to 20MB each
            </p>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* File List */}
      {study.files.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-foreground">
            Uploaded Files ({study.files.length})
          </h4>
          <div className="space-y-2">
            {study.files.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                onRemove={() => removeFile(file.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface FileItemProps {
  file: UploadedFile;
  onRemove: () => void;
}

function FileItem({ file, onRemove }: FileItemProps) {
  return (
    <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:bg-accent/50 transition-colors">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-primary-light rounded-md flex items-center justify-center">
          <FileText className="w-4 h-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            {file.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {formatFileSize(file.size)} • {file.type.toUpperCase()}
          </p>
        </div>
      </div>
      
      <Button
        variant="ghost"
        size="sm"
        onClick={onRemove}
        className="w-8 h-8 p-0 hover:bg-destructive/10 hover:text-destructive"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}