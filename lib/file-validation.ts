import { FileMetadata, ValidationResult } from "@/types/file";
import { generateFileId } from "./file-utils";

// Validation constants
export const VALIDATION_CONSTANTS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_FILES_PER_ROW: 10,
  ALLOWED_IMAGE_TYPES: [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/svg+xml",
    "image/webp",
  ],
  ALLOWED_PDF_TYPE: "application/pdf",
};

/**
 * Validate file size
 */
export function validateFileSize(file: File): ValidationResult {
  if (file.size > VALIDATION_CONSTANTS.MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File exceeds ${
        VALIDATION_CONSTANTS.MAX_FILE_SIZE / 1024 / 1024
      }MB limit`,
    };
  }
  return { valid: true };
}

/**
 * Validate file count
 */
export function validateFileCount(
  currentCount: number,
  newFilesCount: number = 1
): ValidationResult {
  const totalCount = currentCount + newFilesCount;
  if (totalCount > VALIDATION_CONSTANTS.MAX_FILES_PER_ROW) {
    return {
      valid: false,
      error: `Maximum ${VALIDATION_CONSTANTS.MAX_FILES_PER_ROW} files per row allowed`,
    };
  }
  return { valid: true };
}

/**
 * Validate file type (optional - currently allowing all types)
 */
export function validateFileType(file: File): ValidationResult {
  // Currently allowing all file types
  // Can add restrictions here if needed
  return { valid: true };
}

/**
 * Read file as base64
 */
function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

/**
 * Generate thumbnail for images
 */
function generateThumbnail(file: File): Promise<string | undefined> {
  return new Promise((resolve) => {
    // Only generate thumbnails for images
    if (!file.type.startsWith("image/")) {
      resolve(undefined);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Create canvas for thumbnail
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          resolve(undefined);
          return;
        }

        // Calculate thumbnail size (max 200x200)
        const maxSize = 200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxSize) {
            height *= maxSize / width;
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width *= maxSize / height;
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to base64
        const thumbnailData = canvas.toDataURL("image/jpeg", 0.7);
        resolve(thumbnailData);
      };
      img.onerror = () => resolve(undefined);
      img.src = e.target?.result as string;
    };
    reader.onerror = () => resolve(undefined);
    reader.readAsDataURL(file);
  });
}

/**
 * Process file and convert to FileMetadata
 */
export async function processFile(file: File): Promise<FileMetadata> {
  // Validate file
  const sizeValidation = validateFileSize(file);
  if (!sizeValidation.valid) {
    throw new Error(sizeValidation.error);
  }

  const typeValidation = validateFileType(file);
  if (!typeValidation.valid) {
    throw new Error(typeValidation.error);
  }

  // Read file data
  const data = await readFileAsBase64(file);

  // Generate thumbnail for images
  const thumbnailData = await generateThumbnail(file);

  // Create FileMetadata object
  const fileMetadata: FileMetadata = {
    id: generateFileId(),
    name: file.name,
    type: file.type || "application/octet-stream",
    size: file.size,
    uploadedAt: new Date().toISOString(),
    data,
    thumbnailData,
  };

  return fileMetadata;
}

/**
 * Process multiple files
 */
export async function processFiles(
  files: File[],
  currentCount: number = 0
): Promise<{ processed: FileMetadata[]; errors: string[] }> {
  const processed: FileMetadata[] = [];
  const errors: string[] = [];

  // Validate total count
  const countValidation = validateFileCount(currentCount, files.length);
  if (!countValidation.valid) {
    return {
      processed: [],
      errors: [countValidation.error || "Too many files"],
    };
  }

  // Process each file
  for (const file of files) {
    try {
      const fileMetadata = await processFile(file);
      processed.push(fileMetadata);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to process file";
      errors.push(`${file.name}: ${errorMessage}`);
    }
  }

  return { processed, errors };
}
