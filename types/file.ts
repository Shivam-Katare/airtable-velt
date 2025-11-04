/**
 * File metadata structure for attachments
 */
export interface FileMetadata {
  id: string; // Unique identifier (uuid)
  name: string; // Original filename
  type: string; // MIME type (e.g., 'image/png', 'application/pdf')
  size: number; // File size in bytes
  uploadedAt: string; // ISO timestamp
  data: string; // base64 encoded file data
  thumbnailData?: string; // Optional thumbnail for images (base64)
}

/**
 * File validation result
 */
export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * File category types
 */
export type FileCategory = "image" | "pdf" | "generic";

/**
 * Storage info
 */
export interface StorageInfo {
  used: number; // Bytes used
  available: number; // Bytes available
  percentage: number; // Percentage used
}
