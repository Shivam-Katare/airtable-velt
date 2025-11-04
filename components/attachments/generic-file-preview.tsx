"use client";

import React from "react";
import { FileMetadata } from "@/types/file";
import {
  formatFileSize,
  getFileIcon,
  getFileExtension,
} from "@/lib/file-utils";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GenericFilePreviewProps {
  file: FileMetadata;
}

export function GenericFilePreview({ file }: GenericFilePreviewProps) {
  const FileIcon = getFileIcon(file.type);
  const extension = getFileExtension(file.name);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = file.data;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 space-y-6">
      <div className="relative">
        <div className="w-32 h-32 rounded-2xl bg-muted flex items-center justify-center">
          <FileIcon className="w-16 h-16 text-muted-foreground" />
        </div>
        {extension && (
          <div className="absolute -bottom-2 -right-2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
            {extension}
          </div>
        )}
      </div>

      <div className="text-center space-y-2">
        <h3 className="font-semibold text-lg">{file.name}</h3>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{formatFileSize(file.size)}</span>
          <span>•</span>
          <span>{file.type || "Unknown type"}</span>
        </div>
      </div>

      <Button onClick={handleDownload} size="lg">
        <Download className="w-4 h-4 mr-2" />
        Download File
      </Button>

      <p className="text-xs text-muted-foreground max-w-md text-center">
        This file type cannot be previewed in the browser. Click the download
        button to save it to your device.
      </p>
    </div>
  );
}
