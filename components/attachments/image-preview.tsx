"use client";

import React from "react";
import { FileMetadata } from "@/types/file";

interface ImagePreviewProps {
  file: FileMetadata;
}

export function ImagePreview({ file }: ImagePreviewProps) {
  return (
    <div className="flex items-center justify-center h-full p-4">
      <img
        src={file.data}
        alt={file.name}
        className="max-w-full max-h-full object-contain rounded-lg"
      />
    </div>
  );
}
