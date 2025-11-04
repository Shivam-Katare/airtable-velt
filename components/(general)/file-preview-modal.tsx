"use client";

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AttachmentFile } from '@/hooks/use-file-upload';
import {
  getFileType,
  getFileIcon,
  formatFileSize,
  canPreviewInline,
  getFileTypeColor,
} from '@/lib/file-utils';
import {
  Download,
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
} from 'lucide-react';
import useTheme from '@/hooks/use-theme';

interface FilePreviewModalProps {
  files: AttachmentFile[];
  initialIndex?: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FilePreviewModal({
  files,
  initialIndex = 0,
  open,
  onOpenChange,
}: FilePreviewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const { theme } = useTheme();

  if (!files || files.length === 0) {
    return null;
  }

  const currentFile = files[currentIndex];
  const fileType = getFileType(currentFile.type);
  const FileIconComponent = getFileIcon(currentFile.type);
  const canPreview = canPreviewInline(currentFile.type);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : files.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < files.length - 1 ? prev + 1 : 0));
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = currentFile.url;
    link.download = currentFile.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderPreview = () => {
    switch (fileType) {
      case 'image':
        return (
          <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-lg p-4 min-h-[400px]">
            <img
              src={currentFile.url}
              alt={currentFile.name}
              className="max-w-full max-h-[500px] object-contain rounded"
            />
          </div>
        );

      case 'video':
        return (
          <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-lg p-4 min-h-[400px]">
            <video
              src={currentFile.url}
              controls
              className="max-w-full max-h-[500px] rounded"
            >
              Your browser does not support the video tag.
            </video>
          </div>
        );

      case 'pdf':
        return (
          <div className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-lg p-8 min-h-[400px] space-y-4">
            <FileIconComponent className="h-20 w-20 text-gray-400" />
            <div className="text-center">
              <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
                PDF Document
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {currentFile.name}
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleDownload} variant="default">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button
                onClick={() => window.open(currentFile.url, '_blank')}
                variant="outline"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Open in New Tab
              </Button>
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 min-h-[400px]">
            <iframe
              src={currentFile.url}
              className="w-full h-[500px] rounded border-0"
              title={currentFile.name}
            />
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-lg p-8 min-h-[400px] space-y-4">
            <FileIconComponent className="h-20 w-20 text-gray-400" />
            <div className="text-center">
              <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
                {currentFile.name}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Preview not available for this file type
              </p>
            </div>
            <Button onClick={handleDownload} variant="default">
              <Download className="mr-2 h-4 w-4" />
              Download File
            </Button>
          </div>
        );
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold">
              File Preview
            </DialogTitle>
            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownload}
                variant="ghost"
                size="sm"
                className="h-8"
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          {/* Preview Area */}
          {renderPreview()}

          {/* File Info */}
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <FileIconComponent className="h-5 w-5 text-gray-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                  {currentFile.name}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${getFileTypeColor(
                      currentFile.type
                    )}`}
                  >
                    {fileType.toUpperCase()}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {formatFileSize(currentFile.size)}
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            {files.length > 1 && (
              <div className="flex items-center gap-2 ml-4">
                <Button
                  onClick={handlePrevious}
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-600 dark:text-gray-400 whitespace-nowrap">
                  {currentIndex + 1} of {files.length}
                </span>
                <Button
                  onClick={handleNext}
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

