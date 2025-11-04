# Attachments Column Enhancement - Architecture Plan

## Overview

Enhance the Attachments column in the Airtable clone to support file uploads and preview functionality with hover interactions.

## Technical Specifications

### Storage & Constraints

- **Storage**: Client-side using localStorage with base64-encoded files
- **File Size Limit**: 10MB per file
- **Files Per Row**: Maximum 10 files
- **Supported Types**: Images (jpg, png, gif, svg, webp), PDFs, and generic files

---

## Architecture Components

### 1. Data Model Enhancement

#### Current Structure (lib/constant.tsx)

```typescript
{
  attachments: "3 files",
  attachmentSummary: "Design files"
}
```

#### New Structure

```typescript
{
  attachments: FileMetadata[],
  attachmentSummary: string // Auto-generated from file count
}
```

#### FileMetadata Interface (types/file.ts)

```typescript
interface FileMetadata {
  id: string; // Unique identifier (uuid)
  name: string; // Original filename
  type: string; // MIME type
  size: number; // File size in bytes
  uploadedAt: string; // ISO timestamp
  data: string; // base64 encoded file data
  thumbnailData?: string; // Optional thumbnail for images
}
```

---

### 2. Component Architecture

```mermaid
graph TD
    A[DataGrid] --> B[AttachmentCell]
    B --> C[FileDisplayArea]
    B --> D[HoverOverlay]
    D --> E[UploadButton]
    D --> F[PreviewButton]
    E --> G[FileUploadDialog]
    F --> H[FilePreviewModal]
    H --> I[ImagePreview]
    H --> J[PDFPreview]
    H --> K[GenericFilePreview]
```

### Component Details

#### A. AttachmentCell Component

**Path**: `components/attachments/attachment-cell.tsx`

**Responsibilities**:

- Render file count and visual indicators
- Handle hover state management
- Trigger upload and preview actions
- Display file thumbnails in compact view

**State**:

```typescript
{
  isHovered: boolean;
  files: FileMetadata[];
  showUploadDialog: boolean;
  showPreviewModal: boolean;
}
```

**UI Structure**:

```
┌─────────────────────────────────┐
│ 📎 3 files ▼                    │ ← Default state
│ [thumbnails if images]          │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ 📎 3 files                      │
│ ┌─────────┐ ┌──────────┐       │ ← Hover state
│ │ Upload  │ │ Preview  │       │
│ └─────────┘ └──────────┘       │
└─────────────────────────────────┘
```

---

#### B. HoverOverlay Component

**Path**: `components/attachments/hover-overlay.tsx`

**Features**:

- Smooth fade-in animation (200ms)
- Two action buttons side-by-side
- Semi-transparent backdrop
- Positioned absolutely within cell

**Styling**:

```css
- opacity: 0 → 1 on hover
- backdrop: rgba(0,0,0,0.05) light / rgba(255,255,255,0.05) dark
- buttons: glass morphism effect
- z-index: 10
```

---

#### C. FileUploadDialog Component

**Path**: `components/attachments/file-upload-dialog.tsx`

**Features**:

- Modal dialog using Radix UI Dialog
- Drag-and-drop zone
- File picker button
- File validation feedback
- Upload progress indicator
- File list with remove option

**Validation Rules**:

```typescript
const VALIDATION = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  maxFilesPerRow: 10,
  allowedTypes: [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/svg+xml",
    "image/webp",
    "application/pdf",
    // Generic files (all others)
  ],
};
```

**Dialog Structure**:

```
┌──────────────────────────────────────┐
│ Upload Files                      [X] │
├──────────────────────────────────────┤
│                                       │
│  ┌─────────────────────────────────┐ │
│  │  Drop files here or click       │ │
│  │  [Browse Files]                 │ │
│  └─────────────────────────────────┘ │
│                                       │
│  📄 document.pdf (2.3MB)        [X]  │
│  🖼️ image.png (1.5MB)           [X]  │
│                                       │
│  2 of 10 files | 3.8MB of 10MB      │
│                                       │
│  [Cancel]              [Upload All]  │
└──────────────────────────────────────┘
```

---

#### D. FilePreviewModal Component

**Path**: `components/attachments/file-preview-modal.tsx`

**Features**:

- Full-screen modal overlay
- File navigation (prev/next)
- File info display
- Download button
- Close button
- Keyboard navigation (arrow keys, ESC)

**Preview Types**:

1. **ImagePreview**: Direct img tag with base64 src
2. **PDFPreview**: iframe with base64 PDF data
3. **GenericFilePreview**: File icon + metadata + download

**Modal Structure**:

```
┌─────────────────────────────────────────────┐
│ [<] image.png (1 of 3)       [Download] [X] │
├─────────────────────────────────────────────┤
│                                              │
│                                              │
│           [Image Preview Here]               │
│                                              │
│                                              │
├─────────────────────────────────────────────┤
│ Size: 1.5MB | Type: PNG | Uploaded: 2h ago │
│                                        [>]   │
└─────────────────────────────────────────────┘
```

---

### 3. Utility Functions

#### FileStorage Utility

**Path**: `lib/file-storage.ts`

**Functions**:

```typescript
// Save files to localStorage
saveFiles(rowId: string, files: FileMetadata[]): void

// Retrieve files from localStorage
getFiles(rowId: string): FileMetadata[]

// Delete specific file
deleteFile(rowId: string, fileId: string): void

// Check storage quota
getStorageInfo(): { used: number, available: number }

// Clear all files for a row
clearFiles(rowId: string): void
```

**Storage Strategy**:

- Key pattern: `airtable_files_row_{rowId}`
- JSON stringified FileMetadata array
- Automatic cleanup if quota exceeded

---

#### File Validation Utility

**Path**: `lib/file-validation.ts`

**Functions**:

```typescript
interface ValidationResult {
  valid: boolean;
  error?: string;
}

// Validate file size
validateFileSize(file: File): ValidationResult

// Validate file type
validateFileType(file: File): ValidationResult

// Validate total files count
validateFileCount(currentCount: number): ValidationResult

// Convert File to FileMetadata
processFile(file: File): Promise<FileMetadata>

// Generate thumbnail for images
generateThumbnail(file: File): Promise<string>
```

---

#### File Type Detection Utility

**Path**: `lib/file-utils.ts`

**Functions**:

```typescript
// Get file category
getFileCategory(mimeType: string): 'image' | 'pdf' | 'generic'

// Get file icon component
getFileIcon(mimeType: string): LucideIcon

// Format file size
formatFileSize(bytes: number): string

// Format upload date
formatUploadDate(isoDate: string): string

// Map MIME types to icons
const FILE_ICONS = {
  'application/pdf': FileText,
  'image/*': Image,
  'default': File
};
```

---

### 4. Integration with AG Grid

#### Modified EditableCellRenderer

Add conditional rendering for Attachments column:

```typescript
if (params.colDef.field === "Attachments") {
  return (
    <AttachmentCell
      value={params.value}
      rowId={params.node.id}
      onUpdate={(files) => {
        // Update row data
        // Persist to localStorage
      }}
    />
  );
}
```

---

### 5. State Management

#### Local Component State (AttachmentCell)

```typescript
const [files, setFiles] = useState<FileMetadata[]>([]);
const [isHovered, setIsHovered] = useState(false);
const [showUploadDialog, setShowUploadDialog] = useState(false);
const [showPreviewModal, setShowPreviewModal] = useState(false);
const [selectedFileIndex, setSelectedFileIndex] = useState(0);
```

#### Sync with AG Grid

```typescript
// On mount: Load files from localStorage
useEffect(() => {
  const savedFiles = getFiles(rowId);
  setFiles(savedFiles);
}, [rowId]);

// On update: Save to localStorage and update grid
const handleFilesUpdate = (newFiles: FileMetadata[]) => {
  setFiles(newFiles);
  saveFiles(rowId, newFiles);
  params.node.setDataValue("Attachments", newFiles);
  params.node.setDataValue(
    "Attachment Summary",
    `${newFiles.length} file${newFiles.length !== 1 ? "s" : ""}`
  );
};
```

---

### 6. UI/UX Design Specifications

#### Color Scheme

```css
/* Light Mode */
--hover-overlay-bg: rgba(0, 0, 0, 0.05);
--button-bg: rgba(255, 255, 255, 0.9);
--button-border: rgba(0, 0, 0, 0.1);
--button-hover: rgba(0, 0, 0, 0.05);

/* Dark Mode */
--hover-overlay-bg: rgba(255, 255, 255, 0.05);
--button-bg: rgba(30, 30, 30, 0.9);
--button-border: rgba(255, 255, 255, 0.1);
--button-hover: rgba(255, 255, 255, 0.05);
```

#### Animations

```css
/* Hover overlay fade */
.hover-overlay {
  transition: opacity 200ms ease-in-out;
}

/* Button scale on hover */
.action-button:hover {
  transform: scale(1.02);
  transition: transform 150ms ease-out;
}

/* Modal entry */
.modal-overlay {
  animation: fadeIn 200ms ease-in;
}

.modal-content {
  animation: slideUp 300ms ease-out;
}
```

#### Icons (Lucide React)

- Upload: `Upload` icon
- Preview: `Eye` icon
- File types: `FileText`, `Image`, `File`
- Navigation: `ChevronLeft`, `ChevronRight`
- Close: `X`
- Download: `Download`

---

### 7. File Structure

```
components/
├── attachments/
│   ├── attachment-cell.tsx
│   ├── hover-overlay.tsx
│   ├── file-upload-dialog.tsx
│   ├── file-preview-modal.tsx
│   ├── image-preview.tsx
│   ├── pdf-preview.tsx
│   └── generic-file-preview.tsx
├── ui/
│   └── dialog.tsx (new - Radix UI)
lib/
├── file-storage.ts
├── file-validation.ts
└── file-utils.ts
types/
└── file.ts
```

---

### 8. Error Handling

#### Error Scenarios & Solutions

1. **File too large**
   - Show toast: "File exceeds 10MB limit"
   - Highlight file in red in upload dialog
2. **Too many files**
   - Show toast: "Maximum 10 files per row"
   - Disable file picker button
3. **Invalid file type**
   - Show toast: "File type not supported"
   - Only for restricted types if needed
4. **Storage quota exceeded**
   - Show toast: "Storage full. Remove old files."
   - Show storage info in dialog
5. **File processing error**
   - Show toast: "Failed to process file"
   - Log error to console
   - Skip file and continue with others

#### Toast Integration

Use existing Sonner toast system:

```typescript
import { toast } from "sonner";

toast.error("File exceeds 10MB limit");
toast.success("3 files uploaded successfully");
```

---

### 9. Performance Considerations

#### Optimization Strategies

1. **Lazy Loading**

   - Load preview modal components on-demand
   - Defer thumbnail generation

2. **Memoization**

   - Memo AttachmentCell component
   - UseMemo for file lists
   - UseCallback for event handlers

3. **Virtual Scrolling**

   - AG Grid already handles row virtualization
   - Ensure cell renderer is performant

4. **Base64 Optimization**

   - Generate thumbnails at lower resolution (200x200)
   - Compress images before encoding if possible
   - Consider chunking large files

5. **LocalStorage Management**
   - Implement LRU cache strategy
   - Auto-cleanup old files if needed
   - Monitor storage usage

---

### 10. Accessibility

#### ARIA Labels

```typescript
<button aria-label="Upload files to this row">
  <Upload className="w-4 h-4" />
</button>

<button aria-label="Preview attached files">
  <Eye className="w-4 h-4" />
</button>

<div role="dialog" aria-modal="true" aria-labelledby="preview-title">
  ...
</div>
```

#### Keyboard Navigation

- Tab: Navigate between buttons
- Enter/Space: Activate button
- Escape: Close modals
- Arrow keys: Navigate between files in preview
- Drag and drop: Keyboard accessible alternative

---

### 11. Testing Strategy

#### Unit Tests

- File validation functions
- File storage utilities
- File size formatting
- MIME type detection

#### Integration Tests

- Upload flow: select → validate → save → display
- Preview flow: click → load → navigate → close
- Error scenarios: size limit, type validation
- localStorage persistence

#### Manual Testing Checklist

- [ ] Hover shows overlay with buttons
- [ ] Upload dialog opens and accepts files
- [ ] File validation works correctly
- [ ] Files save to localStorage
- [ ] Preview modal shows correct file
- [ ] Navigation between files works
- [ ] Download button works
- [ ] Dark mode styling correct
- [ ] Responsive on different screen sizes
- [ ] Keyboard navigation works
- [ ] Error messages display properly

---

### 12. Migration Path

#### Phase 1: Data Model Update

- Update [`lib/constant.tsx`](lib/constant.tsx) with empty file arrays
- Create type definitions in `types/file.ts`

#### Phase 2: Core Components

- Build AttachmentCell with basic display
- Implement HoverOverlay UI
- Create file utility functions

#### Phase 3: Upload Functionality

- Build FileUploadDialog
- Implement file validation
- Add localStorage integration

#### Phase 4: Preview Functionality

- Build FilePreviewModal
- Implement preview types (image, PDF, generic)
- Add navigation controls

#### Phase 5: Integration & Polish

- Integrate with AG Grid
- Add error handling
- Implement dark mode
- Performance optimization
- Testing & bug fixes

---

## Implementation Notes

### Dependencies to Install

```json
{
  "@radix-ui/react-dialog": "^1.1.15" // Already installed
}
```

### Files to Modify

1. [`components/(general)/data-grid.tsx`](<components/(general)/data-grid.tsx:69>) - Update cellRenderer for Attachments column
2. [`lib/constant.tsx`](lib/constant.tsx:8) - Change attachments from string to array

### New Files to Create

1. `types/file.ts` - Type definitions
2. `components/attachments/attachment-cell.tsx` - Main cell component
3. `components/attachments/hover-overlay.tsx` - Hover UI
4. `components/attachments/file-upload-dialog.tsx` - Upload modal
5. `components/attachments/file-preview-modal.tsx` - Preview modal
6. `components/attachments/image-preview.tsx` - Image preview
7. `components/attachments/pdf-preview.tsx` - PDF preview
8. `components/attachments/generic-file-preview.tsx` - Generic file display
9. `lib/file-storage.ts` - localStorage utilities
10. `lib/file-validation.ts` - Validation utilities
11. `lib/file-utils.ts` - File helper functions

---

## Edge Cases to Handle

1. **Empty state**: No files uploaded yet → Show upload prompt
2. **Single file**: Show preview directly without navigation
3. **Grid resize**: Maintain hover state properly
4. **Concurrent edits**: Handle multiple users scenario (localStorage limitation)
5. **Browser compatibility**: Test localStorage limits across browsers
6. **Large grids**: Performance with many rows having files
7. **File deletion**: Update count and summary properly
8. **Storage full**: Graceful degradation

---

## Future Enhancements (Out of Scope)

1. Backend integration for persistent storage
2. Real-time file sync across users
3. Image editing capabilities
4. Bulk file operations
5. File search and filtering
6. File versioning
7. Share file links
8. Advanced preview (video, audio playback)
