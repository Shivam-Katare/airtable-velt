# Attachments Feature - Quick Reference

## Component Hierarchy

```
AttachmentCell (Main Container)
├── FileDisplayArea (Default View)
│   ├── File Count Badge
│   └── Thumbnail Grid (if images)
│
└── HoverOverlay (On Hover)
    ├── Upload Button → FileUploadDialog
    │   ├── Drag & Drop Zone
    │   ├── File List with Validation
    │   └── Upload Progress
    │
    └── Preview Button → FilePreviewModal
        ├── ImagePreview (for images)
        ├── PDFPreview (for PDFs)
        └── GenericFilePreview (others)
```

## Key Features

### 1. Hover Interaction

- **Trigger**: Mouse hover over Attachments cell
- **Display**: Semi-transparent overlay with two buttons
- **Animation**: Smooth 200ms fade-in
- **Buttons**:
  - 📤 Upload (left)
  - 👁️ Preview (right)

### 2. File Upload

- **Max Size**: 10MB per file
- **Max Count**: 10 files per row
- **Supported**: Images, PDFs, and generic files
- **Storage**: localStorage with base64 encoding
- **Validation**: Real-time with error feedback

### 3. File Preview

- **Image**: Direct display with zoom
- **PDF**: iframe viewer
- **Generic**: File icon + metadata + download
- **Navigation**: Arrow buttons to browse files
- **Keyboard**: Arrow keys, ESC to close

## Data Structure

```typescript
// FileMetadata Interface
{
  id: string;           // UUID
  name: string;         // "document.pdf"
  type: string;         // "application/pdf"
  size: number;         // 2457600 (bytes)
  uploadedAt: string;   // ISO timestamp
  data: string;         // base64 encoded
  thumbnailData?: string; // Optional thumbnail
}
```

## UI States

### Default State (No Hover)

```
┌─────────────────────┐
│ 📎 3 files          │
│ [🖼️] [🖼️] [📄]     │
└─────────────────────┘
```

### Hover State

```
┌─────────────────────┐
│ 📎 3 files          │
│ ┌──────┐ ┌────────┐│
│ │Upload│ │Preview ││
│ └──────┘ └────────┘│
└─────────────────────┘
```

### Upload Dialog

```
┌──────────────────────────────┐
│ Upload Files              [X] │
├──────────────────────────────┤
│ ┌──────────────────────────┐ │
│ │ Drop files or Browse     │ │
│ └──────────────────────────┘ │
│                               │
│ ✓ image.png (1.5MB)      [x] │
│ ✓ report.pdf (800KB)     [x] │
│ ❌ large.zip (15MB) Too big! │
│                               │
│ 2/10 files | 2.3MB/10MB      │
│ [Cancel]        [Upload All] │
└──────────────────────────────┘
```

### Preview Modal

```
┌───────────────────────────────────┐
│ [◀] image.png (1/3) [⬇] [X]      │
├───────────────────────────────────┤
│                                    │
│        [ Image Display ]           │
│                                    │
├───────────────────────────────────┤
│ 1.5MB | PNG | 2 hours ago    [▶]  │
└───────────────────────────────────┘
```

## File Organization

```
components/attachments/
├── attachment-cell.tsx          ⭐ Main cell component
├── hover-overlay.tsx            🎯 Hover UI
├── file-upload-dialog.tsx       📤 Upload modal
├── file-preview-modal.tsx       👁️ Preview modal
├── image-preview.tsx            🖼️ Image viewer
├── pdf-preview.tsx              📄 PDF viewer
└── generic-file-preview.tsx     📁 Generic files

lib/
├── file-storage.ts              💾 localStorage CRUD
├── file-validation.ts           ✅ Validation logic
└── file-utils.ts                🔧 Helper functions

types/
└── file.ts                      📝 TypeScript types
```

## Integration Points

### 1. Data Grid Modification

File: `components/(general)/data-grid.tsx`
Line: ~69

```typescript
// Add to columnDefs
{
  field: "Attachments",
  headerName: "Attachments",
  editable: false,
  width: 200,
  cellRenderer: AttachmentCell, // ← New renderer
}
```

### 2. Data Model Update

File: `lib/constant.tsx`
Lines: 8, 18, 28, etc.

```typescript
// Before
attachments: "3 files",

// After
attachments: [],  // Will be populated from localStorage
```

## Icon Mappings

| File Type                        | Icon               | Color |
| -------------------------------- | ------------------ | ----- |
| Image (jpg, png, gif, svg, webp) | 🖼️ Image           | Blue  |
| PDF                              | 📄 FileText        | Red   |
| Document (docx, xlsx)            | 📊 FileSpreadsheet | Green |
| Generic                          | 📁 File            | Gray  |

## Error Messages

| Error          | Message                           | Action                    |
| -------------- | --------------------------------- | ------------------------- |
| File too large | "File exceeds 10MB limit"         | Show toast, highlight red |
| Too many files | "Maximum 10 files per row"        | Disable add button        |
| Storage full   | "Storage full. Remove old files." | Show storage info         |
| Process error  | "Failed to process file"          | Skip file, show error     |

## Performance Tips

1. **Thumbnails**: Generate at 200x200px max
2. **Memoization**: Use React.memo for AttachmentCell
3. **Lazy Loading**: Load preview modal on-demand
4. **Virtual Scrolling**: AG Grid handles automatically
5. **Base64 Chunking**: Consider for very large files

## Browser Storage Limits

| Browser | localStorage Limit |
| ------- | ------------------ |
| Chrome  | ~10MB              |
| Firefox | ~10MB              |
| Safari  | ~5MB               |
| Edge    | ~10MB              |

**Strategy**: Monitor usage and warn at 80% capacity

## Testing Checklist

- [ ] Hover shows buttons correctly
- [ ] Upload validates file size (test with 15MB file)
- [ ] Upload validates file count (test with 11 files)
- [ ] Preview shows images correctly
- [ ] Preview shows PDFs correctly
- [ ] Preview shows generic files with download
- [ ] Navigation works (prev/next)
- [ ] Keyboard shortcuts work (arrows, ESC)
- [ ] Files persist after page reload
- [ ] Dark mode styling correct
- [ ] Mobile responsive
- [ ] Accessibility (screen readers)

## Phase Implementation Order

1. ✅ **Planning** - Complete
2. 🔄 **Data Model** - Update types and constants
3. 🔄 **Core UI** - AttachmentCell + HoverOverlay
4. 🔄 **Upload** - Dialog + validation + storage
5. 🔄 **Preview** - Modal + file type handlers
6. 🔄 **Polish** - Dark mode + errors + testing

## Next Steps

1. Review and approve this architectural plan
2. Switch to Code mode to begin implementation
3. Start with data model and type definitions
4. Build components incrementally
5. Test each feature before moving to next
