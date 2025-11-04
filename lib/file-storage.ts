import { FileMetadata, StorageInfo } from "@/types/file";

const STORAGE_PREFIX = "airtable_files_row_";
const STORAGE_KEY_PATTERN = /^airtable_files_row_/;

/**
 * Get storage key for a row
 */
function getStorageKey(rowId: string): string {
  return `${STORAGE_PREFIX}${rowId}`;
}

/**
 * Save files to localStorage
 */
export function saveFiles(rowId: string, files: FileMetadata[]): void {
  try {
    const key = getStorageKey(rowId);
    const data = JSON.stringify(files);
    localStorage.setItem(key, data);
  } catch (error) {
    console.error("Failed to save files to localStorage:", error);
    // Handle quota exceeded error
    if (error instanceof DOMException && error.name === "QuotaExceededError") {
      throw new Error("Storage quota exceeded. Please remove some files.");
    }
    throw error;
  }
}

/**
 * Retrieve files from localStorage
 */
export function getFiles(rowId: string): FileMetadata[] {
  try {
    const key = getStorageKey(rowId);
    const data = localStorage.getItem(key);

    if (!data) {
      return [];
    }

    return JSON.parse(data) as FileMetadata[];
  } catch (error) {
    console.error("Failed to retrieve files from localStorage:", error);
    return [];
  }
}

/**
 * Delete specific file from a row
 */
export function deleteFile(rowId: string, fileId: string): void {
  try {
    const files = getFiles(rowId);
    const updatedFiles = files.filter((file) => file.id !== fileId);
    saveFiles(rowId, updatedFiles);
  } catch (error) {
    console.error("Failed to delete file:", error);
    throw error;
  }
}

/**
 * Clear all files for a row
 */
export function clearFiles(rowId: string): void {
  try {
    const key = getStorageKey(rowId);
    localStorage.removeItem(key);
  } catch (error) {
    console.error("Failed to clear files:", error);
    throw error;
  }
}

/**
 * Get storage usage information
 */
export function getStorageInfo(): StorageInfo {
  try {
    // Calculate used storage
    let usedBytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && STORAGE_KEY_PATTERN.test(key)) {
        const value = localStorage.getItem(key);
        if (value) {
          // Calculate size in bytes (UTF-16, so 2 bytes per character)
          usedBytes += key.length * 2 + value.length * 2;
        }
      }
    }

    // Most browsers have ~10MB localStorage limit
    const availableBytes = 10 * 1024 * 1024;
    const percentage = (usedBytes / availableBytes) * 100;

    return {
      used: usedBytes,
      available: availableBytes,
      percentage: Math.round(percentage * 100) / 100,
    };
  } catch (error) {
    console.error("Failed to get storage info:", error);
    return {
      used: 0,
      available: 10 * 1024 * 1024,
      percentage: 0,
    };
  }
}

/**
 * Get all row IDs that have files
 */
export function getAllRowsWithFiles(): string[] {
  const rowIds: string[] = [];

  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && STORAGE_KEY_PATTERN.test(key)) {
        const rowId = key.replace(STORAGE_PREFIX, "");
        rowIds.push(rowId);
      }
    }
  } catch (error) {
    console.error("Failed to get rows with files:", error);
  }

  return rowIds;
}

/**
 * Get total file count across all rows
 */
export function getTotalFileCount(): number {
  let count = 0;

  try {
    const rowIds = getAllRowsWithFiles();
    for (const rowId of rowIds) {
      const files = getFiles(rowId);
      count += files.length;
    }
  } catch (error) {
    console.error("Failed to get total file count:", error);
  }

  return count;
}

/**
 * Clear all file data from localStorage
 */
export function clearAllFiles(): void {
  try {
    const rowIds = getAllRowsWithFiles();
    for (const rowId of rowIds) {
      clearFiles(rowId);
    }
  } catch (error) {
    console.error("Failed to clear all files:", error);
    throw error;
  }
}

/**
 * Check if storage is near capacity
 */
export function isStorageNearCapacity(threshold: number = 80): boolean {
  const info = getStorageInfo();
  return info.percentage >= threshold;
}
