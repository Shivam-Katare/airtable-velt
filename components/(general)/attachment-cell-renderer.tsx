"use client";

import React, { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Eye, Paperclip } from "lucide-react";
import { useFileUpload, AttachmentFile } from "@/hooks/use-file-upload";
import { FilePreviewModal } from "./file-preview-modal";
import useTheme from "@/hooks/use-theme";
import { useToast } from "@/hooks/use-toast";

interface AttachmentCellRendererProps {
  value: AttachmentFile[] | string;
  node: {
    rowIndex: string;
    setDataValue: (field: string, value: any) => void;
  };
  colDef: {
    field: string;
  };
}

export const AttachmentCellRenderer = React.memo(
  function AttachmentCellRenderer(params: AttachmentCellRendererProps) {
    const [isHovered, setIsHovered] = useState(false);
    const [previewOpen, setPreviewOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { theme } = useTheme();
    const { toast } = useToast();

    // Handle both old string format and new array format
    const attachments: AttachmentFile[] = Array.isArray(params.value)
      ? params.value
      : [];

    const { uploadMultipleFiles, isUploading, error } = useFileUpload({
      maxSizeInMB: 10,
      userId: "current-user", // TODO: Get from user context
    });

    const handleFileSelect = useCallback(
      async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        try {
          const newAttachments = await uploadMultipleFiles(files);
          const updatedAttachments = [...attachments, ...newAttachments];

          // Update the cell value
          params.node.setDataValue(params.colDef.field, updatedAttachments);

          toast({
            title: "Success",
            description: `${newAttachments.length} file(s) uploaded successfully`,
          });

          // Reset file input
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        } catch (err) {
          toast({
            title: "Upload Failed",
            description: error || "Failed to upload files",
            variant: "destructive",
          });
        }
      },
      [attachments, uploadMultipleFiles, params, error, toast]
    );

    const handleUploadClick = useCallback((e: React.MouseEvent) => {
      e.stopPropagation();
      fileInputRef.current?.click();
    }, []);

    const handlePreviewClick = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        if (attachments.length > 0) {
          setPreviewOpen(true);
        }
      },
      [attachments]
    );

    const attachmentCount = attachments.length;
    const hasAttachments = attachmentCount > 0;

    return (
      <>
        <div
          className="relative w-full h-full group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx,.txt,video/*"
          />

          {/* Default view - show attachment count */}
          <div
            className={`flex items-center h-full px-2 ${
              isHovered ? "invisible" : "visible"
            }`}
          >
            {hasAttachments ? (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Paperclip className="h-4 w-4" />
                <span>
                  {attachmentCount} {attachmentCount === 1 ? "file" : "files"}
                </span>
              </div>
            ) : (
              <span className="text-sm text-gray-400 dark:text-gray-600">
                No files
              </span>
            )}
          </div>

          {/* Hover view - show action buttons */}
          {isHovered && (
            <div className="absolute inset-0 flex items-center gap-1 px-1 z-10 bg-background border border-border rounded transition-all duration-200">
              <Button
                onClick={handleUploadClick}
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs flex-1"
                disabled={isUploading}
              >
                <Upload className="h-3 w-3 mr-1" />
                {isUploading ? "Uploading..." : "Upload"}
              </Button>

              {hasAttachments && (
                <Button
                  onClick={handlePreviewClick}
                  variant="ghost"
                  size="sm"
                  className="h-7 px-2 text-xs flex-1"
                >
                  <Eye className="h-3 w-3 mr-1" />
                  Preview
                </Button>
              )}
            </div>
          )}

          {/* Loading indicator */}
          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-800/80">
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-blue-600"></div>
            </div>
          )}
        </div>

        {/* File Preview Modal */}
        {hasAttachments && (
          <FilePreviewModal
            files={attachments}
            initialIndex={attachments.length - 1} // Show latest file first
            open={previewOpen}
            onOpenChange={setPreviewOpen}
          />
        )}
      </>
    );
  }
);
