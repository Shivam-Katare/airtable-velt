"use client";

import React from "react";
import { FileMetadata } from "@/types/file";

interface PDFPreviewProps {
  file: FileMetadata;
}

export function PDFPreview({ file }: PDFPreviewProps) {
  return (
    <div className="h-full w-full">
      <iframe
        src={file.data}
        className="w-full h-full border-0"
        title={file.name}
      />
    </div>
  );
}
