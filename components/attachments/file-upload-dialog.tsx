"use client";

import React, { useCallback, useState, useRef } from "react";
import { Upload, X, Paperclip } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileMetadata } from "@/types/file";
import { processFiles, VALIDATION_CONSTANTS } from "@/lib/file-validation";
import {
  formatFileSize,
  getFileIcon,
  truncateFilename,
} from "@/lib/file-utils";
import { toast } from "sonner";

interface FileUploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (files: FileMetadata[]) => void;
  currentFileCount: number;
}

export function FileUploadDialog({
  isOpen,
  onClose,
  currentFileCount,
  onUpload,
}: FileUploadDialogProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback(
    (files: FileList | null) => {
      if (!files) return;

      const fileArray = Array.from(files);
      const remainingSlots =
        VALIDATION_CONSTANTS.MAX_FILES_PER_ROW -
        currentFileCount -
        selectedFiles.length;

      if (fileArray.length > remainingSlots) {
        toast.error(
          `You can only add ${remainingSlots} more file${
            remainingSlots !== 1 ? "s" : ""
          }`
        );
        return;
      }

      // Filter out files that are too large
      const validFiles: File[] = [];
      const invalidFiles: string[] = [];

      fileArray.forEach((file) => {
        if (file.size > VALIDATION_CONSTANTS.MAX_FILE_SIZE) {
          invalidFiles.push(file.name);
        } else {
          validFiles.push(file);
        }
      });

      if (invalidFiles.length > 0) {
        toast.error(`Files exceed 10MB limit: ${invalidFiles.join(", ")}`);
      }

      if (validFiles.length > 0) {
        setSelectedFiles((prev) => [...prev, ...validFiles]);
      }
    },
    [currentFileCount, selectedFiles.length]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      handleFileSelect(e.dataTransfer.files);
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const removeFile = useCallback((index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setIsUploading(true);
    try {
      const { processed, errors } = await processFiles(
        selectedFiles,
        currentFileCount
      );

      if (errors.length > 0) {
        errors.forEach((error) => toast.error(error));
      }

      if (processed.length > 0) {
        onUpload(processed);
        toast.success(
          `${processed.length} file${
            processed.length !== 1 ? "s" : ""
          } uploaded successfully`
        );
        setSelectedFiles([]);
        onClose();
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to upload files"
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = () => {
    if (!isUploading) {
      setSelectedFiles([]);
      onClose();
    }
  };

  const totalSize = selectedFiles.reduce((sum, file) => sum + file.size, 0);
  const canAddMore =
    currentFileCount + selectedFiles.length <
    VALIDATION_CONSTANTS.MAX_FILES_PER_ROW;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Upload Files</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Drag and Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`
              border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
              ${
                isDragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50 hover:bg-accent/50"
              }
            `}
            onClick={() => canAddMore && fileInputRef.current?.click()}
          >
            <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm font-medium mb-1">
              {canAddMore
                ? "Drop files here or click to browse"
                : "Maximum files reached"}
            </p>
            <p className="text-xs text-muted-foreground">
              Max {VALIDATION_CONSTANTS.MAX_FILE_SIZE / 1024 / 1024}MB per file
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => handleFileSelect(e.target.files)}
            disabled={!canAddMore}
          />

          {/* File List */}
          {selectedFiles.length > 0 && (
            <div className="space-y-2 max-h-[200px] overflow-y-auto">
              {selectedFiles.map((file, index) => {
                const FileIcon = getFileIcon(file.type);
                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-2 rounded-md bg-accent/50 group"
                  >
                    <FileIcon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {truncateFilename(file.name)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFile(index);
                      }}
                      disabled={isUploading}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Summary */}
          {selectedFiles.length > 0 && (
            <div className="text-xs text-muted-foreground flex items-center justify-between px-2">
              <span>
                {currentFileCount + selectedFiles.length} of{" "}
                {VALIDATION_CONSTANTS.MAX_FILES_PER_ROW} files
              </span>
              <span>{formatFileSize(totalSize)}</span>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isUploading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            disabled={selectedFiles.length === 0 || isUploading}
          >
            <Paperclip className="w-4 h-4 mr-2" />
            {isUploading
              ? "Uploading..."
              : `Upload ${
                  selectedFiles.length > 0 ? `(${selectedFiles.length})` : ""
                }`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
