/**
 * File validation utilities for upload functionality
 * Ensures uploaded files meet security and size requirements
 */

const MAX_FILES = 10;
const MAX_SIZE_MB = 20;

// Allowed MIME types for file uploads
const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
  'application/msword', // .doc
  'text/plain' // .txt
];

// Allowed file extensions as backup check
const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.doc', '.txt'];

export interface ValidationResult {
  ok: boolean;
  reason?: string;
}

/**
 * Validates an array of files against size and type constraints
 */
export function validateFiles(files: File[]): ValidationResult {
  // Check file count limit
  if (files.length > MAX_FILES) {
    return { 
      ok: false, 
      reason: `Maximum ${MAX_FILES} files allowed. You selected ${files.length} files.` 
    };
  }
  
  // Check each file individually
  for (const file of files) {
    const sizeValidation = validateFileSize(file);
    if (!sizeValidation.ok) {
      return sizeValidation;
    }
    
    const typeValidation = validateFileType(file);
    if (!typeValidation.ok) {
      return typeValidation;
    }
  }
  
  return { ok: true };
}

/**
 * Validates individual file size
 */
export function validateFileSize(file: File): ValidationResult {
  const maxSizeBytes = MAX_SIZE_MB * 1024 * 1024;
  
  if (file.size > maxSizeBytes) {
    const fileSizeMB = (file.size / (1024 * 1024)).toFixed(1);
    return { 
      ok: false, 
      reason: `"${file.name}" is ${fileSizeMB}MB. Maximum file size is ${MAX_SIZE_MB}MB.` 
    };
  }
  
  return { ok: true };
}

/**
 * Validates file type using MIME type and extension
 */
export function validateFileType(file: File): ValidationResult {
  // Check MIME type
  if (!ALLOWED_TYPES.includes(file.type)) {
    // If MIME type check fails, check file extension as fallback
    const hasValidExtension = ALLOWED_EXTENSIONS.some(ext => 
      file.name.toLowerCase().endsWith(ext)
    );
    
    if (!hasValidExtension) {
      return { 
        ok: false, 
        reason: `"${file.name}" has an unsupported file type. Please upload PDF, DOCX, or TXT files only.` 
      };
    }
  }
  
  return { ok: true };
}

/**
 * Formats file size for display
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

/**
 * Gets file type icon name for display
 */
export function getFileTypeIcon(filename: string): string {
  const extension = filename.toLowerCase().split('.').pop();
  
  switch (extension) {
    case 'pdf':
      return 'FileText';
    case 'docx':
    case 'doc':
      return 'FileText';
    case 'txt':
      return 'FileText';
    default:
      return 'File';
  }
}