import { useState, useCallback } from 'react';

export interface AttachmentFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  uploadedAt: Date;
  uploadedBy: string;
}

interface UseFileUploadOptions {
  maxSizeInMB?: number;
  allowedTypes?: string[];
  userId?: string;
}

interface UseFileUploadReturn {
  uploadFile: (file: File) => Promise<AttachmentFile>;
  uploadMultipleFiles: (files: FileList | File[]) => Promise<AttachmentFile[]>;
  isUploading: boolean;
  error: string | null;
  clearError: () => void;
}

const DEFAULT_MAX_SIZE_MB = 10;
const DEFAULT_ALLOWED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/svg+xml',
  'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
  'video/mp4',
  'video/webm',
];

export function useFileUpload(options: UseFileUploadOptions = {}): UseFileUploadReturn {
  const {
    maxSizeInMB = DEFAULT_MAX_SIZE_MB,
    allowedTypes = DEFAULT_ALLOWED_TYPES,
    userId = 'current-user',
  } = options;

  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const validateFile = useCallback(
    (file: File): string | null => {
      // Check file size
      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
      if (file.size > maxSizeInBytes) {
        return `File size exceeds ${maxSizeInMB}MB limit`;
      }

      // Check file type
      if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
        return `File type ${file.type} is not allowed`;
      }

      return null;
    },
    [maxSizeInMB, allowedTypes]
  );

  const fileToBase64 = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to read file'));
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }, []);

  const uploadFile = useCallback(
    async (file: File): Promise<AttachmentFile> => {
      setIsUploading(true);
      setError(null);

      try {
        // Validate file
        const validationError = validateFile(file);
        if (validationError) {
          throw new Error(validationError);
        }

        // Convert to base64 (for demo purposes - in production, upload to server)
        const dataUrl = await fileToBase64(file);

        // Create attachment object
        const attachment: AttachmentFile = {
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          name: file.name,
          type: file.type,
          size: file.size,
          url: dataUrl,
          uploadedAt: new Date(),
          uploadedBy: userId,
        };

        return attachment;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to upload file';
        setError(errorMessage);
        throw err;
      } finally {
        setIsUploading(false);
      }
    },
    [validateFile, fileToBase64, userId]
  );

  const uploadMultipleFiles = useCallback(
    async (files: FileList | File[]): Promise<AttachmentFile[]> => {
      setIsUploading(true);
      setError(null);

      try {
        const fileArray = Array.from(files);
        const uploadPromises = fileArray.map((file) => uploadFile(file));
        const results = await Promise.all(uploadPromises);
        return results;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to upload files';
        setError(errorMessage);
        throw err;
      } finally {
        setIsUploading(false);
      }
    },
    [uploadFile]
  );

  return {
    uploadFile,
    uploadMultipleFiles,
    isUploading,
    error,
    clearError,
  };
}

