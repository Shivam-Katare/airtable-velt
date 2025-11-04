"use client";

import { useSetDocument, VeltComments, VeltCommentTool } from "@veltdev/react";
import {
  AllCommunityModule,
  GridOptions,
  ModuleRegistry,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import React, { useCallback, useMemo, useState, useRef } from "react";
import useTheme from "@/hooks/use-theme";
import { rowdata } from "@/lib/constant";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import { AttachmentCell } from "@/components/attachments/attachment-cell";

ModuleRegistry.registerModules([AllCommunityModule]);

const range = (len: number) => Array.from({ length: len }, (_, i) => i);

// Define the column headers to map to the task's keys
const TASK_HEADERS: string[] = [
  "ID",
  "Name",
  "Notes",
  "Assignee",
  "Status",
  "Attachments",
  "Attachment Summary",
  "assigneeColor",
];
const DoesRequireSmallColum = (i: string) => {
  return ["ID", "Status", "Attachments"].includes(i);
};
const makeData = (rows: number, columns: number) => {
  const taskData = rowdata;
  const data = range(rows).map((rowIndex) => {
    const rowData: Record<string, any> = {};
    for (let colIndex = 0; colIndex < columns; colIndex++) {
      const colLabel = TASK_HEADERS[colIndex]; // Use the key names directly
      if (rowIndex === 0) {
        rowData[colLabel] = colLabel || "";
      } else {
        if (colIndex < 8 && rowIndex - 1 < taskData.length) {
          const value = Object.values(taskData[rowIndex - 1])[colIndex];
          // Handle array values (like attachments)
          rowData[colLabel] = Array.isArray(value) ? value : value;
        } else {
          rowData[colLabel] = "";
        }
      }
    }
    return rowData;
  });
  data.shift();
  return data;
};

export default function Page() {
  const COLUMNS_COUNT = 10; // Use TASK_HEADERS length to define column count
  const DEFAULT_ROWS_COUNT = 25;
  const { theme } = useTheme(); // Fetch the current theme (light or dark)
  const [rowData] = useState(() => makeData(DEFAULT_ROWS_COUNT, COLUMNS_COUNT));
  const gridRef = useRef<AgGridReact>(null);

  const columnDefs = useMemo(() => {
    return TASK_HEADERS.map((header) => ({
      field: header, // Set the field to be the same as the header key
      headerName: header, // Use header as the display name
      editable: header !== "Attachments", // Attachments column is not directly editable
      width: DoesRequireSmallColum(header)
        ? 120
        : header === "Attachments"
        ? 200
        : 220,
      cellRenderer:
        header === "Attachments"
          ? AttachmentCellRenderer
          : EditableCellRenderer,
    }));
  }, [COLUMNS_COUNT]);

  const gridOptions = useMemo<GridOptions>(
    () => ({
      suppressDragLeaveHidesColumns: true,
      suppressScrollOnNewData: true,
      suppressMenuHide: true,
      rowSelection: "multiple",
      suppressColumnVirtualisation: true,
      suppressRowVirtualisation: false,
      animateRows: false,
      enableCellTextSelection: true,
    }),
    []
  );

  useSetDocument("airtable-inventory", { documentName: "stock-management" });

  return (
    <div className="flex-1 flex flex-col">
      <div
        className={`ag-theme-${
          theme === "dark" ? "alpine-dark" : "alpine"
        } flex-1`}
      >
        <VeltComments
          popoverMode={true}
          customAutocompleteSearch={true}
          darkMode={theme === "dark"}
        />
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          gridOptions={gridOptions}
          headerHeight={36}
          rowHeight={40}
          suppressCellFocus={true}
          suppressMovableColumns={true}
          suppressFieldDotNotation={true}
          debounceVerticalScrollbar={true}
          suppressContextMenu={true}
        />
      </div>
      {/* Add row button */}
      <div className="border-t border-border bg-background">
        <div className="p-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add...
          </Button>
          <span className="text-sm text-muted-foreground ml-4">
            {rowdata.length} records
          </span>
        </div>
      </div>
    </div>
  );
}

const EditableCellRenderer = React.memo(function EditableCellRenderer(params: {
  value: string;
  node: {
    rowIndex: string;
    setDataValue: (v1: string, v2: string) => void;
  };
  colDef: {
    field: string;
  };
  data: {
    assigneeColor: string;
  };
}) {
  const [value, setValue] = useState(params.value);
  const cellId = `cell-${params.node.rowIndex}-${params.colDef.field}`;
  const hasData = value && value.toString().trim() !== "";
  const { theme } = useTheme();

  const onBlur = useCallback(() => {
    params.node.setDataValue(params.colDef.field, value);
  }, [value, params]);

  if (params.colDef.field === "assigneeColor") {
    return null;
  }
  // Only apply background color if the column is "Assignee"
  const isAssigneeColumn = params.colDef.field === "Assignee";
  const assignee = params.value;
  const assigneeColor =
    isAssigneeColumn && assignee ? params?.data?.assigneeColor : "";
  console.log(assigneeColor);
  return (
    <div
      className={`relative w-full h-full group`}
      id={cellId}
      data-velt-target-comment-element-id={cellId}
    >
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={onBlur}
        className={`${
          isAssigneeColumn ? "w-3/4 text-white " : "w-full"
        } h-full focus:outline-none bg-transparent text-sm px-2 pr-9 inline-flex items-center p-1 rounded-full`}
        style={{
          fontFamily: "Arial, sans-serif",
          boxSizing: "border-box",
          backgroundColor: assigneeColor ?? "transparent", // Only set background color for Assignee column
        }}
      />
      {hasData && (
        <div className="absolute top-1 right-2 h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="rounded-full transition-colors cursor-pointer">
            <VeltCommentTool
              targetElementId={cellId}
              style={{ width: "18px", height: "18px" }}
              darkMode={theme === "dark"}
            />
          </div>
        </div>
      )}
    </div>
  );
});

// Attachment Cell Renderer wrapper
const AttachmentCellRenderer = React.memo(
  function AttachmentCellRenderer(params: {
    node: {
      id: string;
    };
  }) {
    return <AttachmentCell rowId={params.node.id || "0"} />;
  }
);
