"use client";

import React, { useState, useEffect } from "react";
import { Paperclip, Upload, Eye } from "lucide-react";
import { FileMetadata } from "@/types/file";
import { getFiles, saveFiles } from "@/lib/file-storage";
import { FileUploadDialog } from "./file-upload-dialog";
import { FilePreviewModal } from "./file-preview-modal";
import { Button } from "@/components/ui/button";

interface AttachmentCellProps {
  rowId: string;
  onFilesChange?: (files: FileMetadata[]) => void;
}

export function AttachmentCell({ rowId, onFilesChange }: AttachmentCellProps) {
  const [files, setFiles] = useState<FileMetadata[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  // Load files from localStorage on mount
  useEffect(() => {
    const savedFiles = getFiles(rowId);
    setFiles(savedFiles);
  }, [rowId]);

  const handleFilesUpload = (newFiles: FileMetadata[]) => {
    const updatedFiles = [...files, ...newFiles];
    setFiles(updatedFiles);
    saveFiles(rowId, updatedFiles);
    onFilesChange?.(updatedFiles);
  };

  const handlePreview = () => {
    if (files.length > 0) {
      setShowPreviewModal(true);
    }
  };

  const hasFiles = files.length > 0;
  const latestFileIndex = files.length - 1;

  // Get thumbnails for display (max 3)
  const thumbnails = files
    .filter((file) => file.thumbnailData)
    .slice(0, 3)
    .map((file) => file.thumbnailData);

  return (
    <>
      <div
        className="relative w-full h-full flex items-center px-2 group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Default display */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <Paperclip className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <span className="text-sm truncate">
            {hasFiles
              ? `${files.length} file${files.length !== 1 ? "s" : ""}`
              : "No files"}
          </span>

          {/* Thumbnail preview */}
          {thumbnails.length > 0 && (
            <div className="flex gap-1 ml-2">
              {thumbnails.map((thumb, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded overflow-hidden border border-border"
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Hover overlay with buttons */}
        {isHovered && (
          <div className="absolute inset-0 bg-background/95 flex items-center justify-center gap-2 px-2 transition-opacity duration-200">
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                setShowUploadDialog(true);
              }}
              className="text-xs h-7"
            >
              <Upload className="w-3 h-3 mr-1" />
              Upload
            </Button>

            {hasFiles && (
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePreview();
                }}
                className="text-xs h-7"
              >
                <Eye className="w-3 h-3 mr-1" />
                Preview
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Upload Dialog */}
      <FileUploadDialog
        isOpen={showUploadDialog}
        onClose={() => setShowUploadDialog(false)}
        onUpload={handleFilesUpload}
        currentFileCount={files.length}
      />

      {/* Preview Modal */}
      {hasFiles && (
        <FilePreviewModal
          isOpen={showPreviewModal}
          onClose={() => setShowPreviewModal(false)}
          files={files}
          initialFileIndex={latestFileIndex}
        />
      )}
    </>
  );
}
