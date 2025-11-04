import {
  FileText,
  Image as ImageIcon,
  Video,
  File as FileIcon,
  Table,
  type LucideIcon,
} from 'lucide-react';

export type FileType = 'image' | 'pdf' | 'document' | 'spreadsheet' | 'video' | 'text' | 'other';

/**
 * Determine the file type category from MIME type
 */
export function getFileType(mimeType: string): FileType {
  if (mimeType.startsWith('image/')) return 'image';
  if (mimeType === 'application/pdf') return 'pdf';
  if (
    mimeType.includes('word') ||
    mimeType === 'application/msword' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    return 'document';
  }
  if (
    mimeType.includes('sheet') ||
    mimeType === 'application/vnd.ms-excel' ||
    mimeType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ) {
    return 'spreadsheet';
  }
  if (mimeType.startsWith('video/')) return 'video';
  if (mimeType === 'text/plain') return 'text';
  return 'other';
}

/**
 * Get the appropriate icon for a file type
 */
export function getFileIcon(mimeType: string): LucideIcon {
  const fileType = getFileType(mimeType);
  
  switch (fileType) {
    case 'image':
      return ImageIcon;
    case 'pdf':
    case 'document':
    case 'text':
      return FileText;
    case 'spreadsheet':
      return Table;
    case 'video':
      return Video;
    default:
      return FileIcon;
  }
}

/**
 * Format file size in human-readable format
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Get file extension from filename
 */
export function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : '';
}

/**
 * Check if file type can be previewed inline
 */
export function canPreviewInline(mimeType: string): boolean {
  const fileType = getFileType(mimeType);
  return ['image', 'pdf', 'video', 'text'].includes(fileType);
}

/**
 * Get a color class for file type badge
 */
export function getFileTypeColor(mimeType: string): string {
  const fileType = getFileType(mimeType);
  
  switch (fileType) {
    case 'image':
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
    case 'pdf':
      return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
    case 'document':
      return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300';
    case 'spreadsheet':
      return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
    case 'video':
      return 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300';
    case 'text':
      return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
    default:
      return 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300';
  }
}

