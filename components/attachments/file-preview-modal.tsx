"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X, Download } from "lucide-react";
import { FileMetadata } from "@/types/file";
import {
  formatFileSize,
  formatUploadDate,
  getFileCategory,
} from "@/lib/file-utils";
import { ImagePreview } from "./image-preview";
import { PDFPreview } from "./pdf-preview";
import { GenericFilePreview } from "./generic-file-preview";

interface FilePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  files: FileMetadata[];
  initialFileIndex?: number;
}

export function FilePreviewModal({
  isOpen,
  onClose,
  files,
  initialFileIndex = 0,
}: FilePreviewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialFileIndex);

  useEffect(() => {
    setCurrentIndex(initialFileIndex);
  }, [initialFileIndex]);

  const currentFile = files[currentIndex];
  const hasMultipleFiles = files.length > 1;

  const handlePrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : files.length - 1));
  }, [files.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < files.length - 1 ? prev + 1 : 0));
  }, [files.length]);

  const handleDownload = useCallback(() => {
    if (!currentFile) return;

    // Create download link
    const link = document.createElement("a");
    link.href = currentFile.data;
    link.download = currentFile.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [currentFile]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          handlePrevious();
          break;
        case "ArrowRight":
          e.preventDefault();
          handleNext();
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handlePrevious, handleNext, onClose]);

  if (!currentFile) return null;

  const fileCategory = getFileCategory(currentFile.type);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] p-0 gap-0">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b mt-6">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {hasMultipleFiles && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handlePrevious}
                className="flex-shrink-0"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">
                {currentFile.name}
              </h3>
              {hasMultipleFiles && (
                <p className="text-xs text-muted-foreground">
                  {currentIndex + 1} of {files.length}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDownload}
              title="Download file"
            >
              <Download className="h-4 w-4" />
            </Button>
            {hasMultipleFiles && (
              <Button variant="ghost" size="icon" onClick={handleNext}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-muted/20">
          {fileCategory === "image" && <ImagePreview file={currentFile} />}
          {fileCategory === "pdf" && <PDFPreview file={currentFile} />}
          {fileCategory === "generic" && (
            <GenericFilePreview file={currentFile} />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t text-xs text-muted-foreground">
          <span>{formatFileSize(currentFile.size)}</span>
          <span>{currentFile.type}</span>
          <span>Uploaded {formatUploadDate(currentFile.uploadedAt)}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
