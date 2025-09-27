"use client";

import { rowdata } from "@/lib/constant";
import { useSetDocument, VeltComments, VeltCommentTool } from "@veltdev/react";
import {
  AllCommunityModule,
  GridOptions,
  ModuleRegistry,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import React, { useCallback, useMemo, useState, useRef } from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";
import useTheme from "@/hooks/use-theme";

ModuleRegistry.registerModules([AllCommunityModule]);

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

const getColumnLabel = (index: number): string => {
  if (index < TASK_HEADERS.length) {
    return TASK_HEADERS[index];
  }
  return "";
};

const range = (len: number) => Array.from({ length: len }, (_, i) => i);

const HEADER_TO_KEY: Record<string, keyof (typeof rowdata)[number]> = {
  ID: "id",
  Name: "name",
  Notes: "notes",
  Assignee: "assignee",
  Status: "status",
  Attachments: "attachments",
  "Attachment Summary": "attachmentSummary",
  assigneeColor: "assigneeColor",
};

const makeData = (rows: number, columns: number) => {
  return range(rows).map((rowIndex) => {
    const rowData: Record<string, string | number> = {};
    const task = rowdata[rowIndex];

    for (let colIndex = 0; colIndex < columns; colIndex++) {
      const colLabel = getColumnLabel(colIndex);

      if (task && colIndex < TASK_HEADERS.length) {
        const key = HEADER_TO_KEY[TASK_HEADERS[colIndex]];
        rowData[colLabel] = task[key] ?? "";
      } else {
        rowData[colLabel] = "";
      }
    }

    return rowData;
  });
};

const DoesRequireSmallColum = (i: number) => {
  return [0, 4, 5].includes(i);
};

export default function DataGrid() {
  const COLUMNS_COUNT = 10;
  const DEFAULT_ROWS_COUNT = 20;
  const [rowData] = useState(() => makeData(DEFAULT_ROWS_COUNT, COLUMNS_COUNT));
  const gridRef = useRef<AgGridReact>(null);

  const columnDefs = useMemo(() => {
    return range(COLUMNS_COUNT).map((i) => {
      //Removing the assignerColor column to blank column
      if (i === 7) {
        i = 8;
      }
      return {
        field: getColumnLabel(i),
        headerName: getColumnLabel(i),
        editable: true,
        width: DoesRequireSmallColum(i) ? 120 : 220,
        // Corrected this line to pass the function as a reference, not invoking it
        cellRenderer: EditableCellRenderer,
      };
    });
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
  const { theme } = useTheme();
  return (
    <div className="flex-1 flex flex-col">
      <div
        className={`${
          theme == "light" ? "ag-theme-alpine" : "ag-theme-alpine-dark "
        } flex-1`}
      >
        <VeltComments
          popoverMode={true}
          customAutocompleteSearch={true}
          darkMode={theme == "dark"}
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
            {rowData.length} records
          </span>
        </div>
      </div>
    </div>
  );
}

// Editable cell renderer for other fields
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
  if (params.colDef.field === "assigneeColor") {
    return null;
  }
  const [value, setValue] = useState(params.value);
  const cellId = `cell-${params.colDef.field}-${params.node.rowIndex}`;
  const hasData = value && value.toString().trim() !== "";

  const onBlur = useCallback(() => {
    params.node.setDataValue(params.colDef.field, value);
  }, [value, params]);

  // Only apply background color if the column is "Assignee"
  const isAssigneeColumn = params.colDef.field === "Assignee";
  const assignee = params.value;
  const assigneeColor =
    isAssigneeColumn && assignee ? params?.data?.assigneeColor : "";
  const { theme } = useTheme();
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
          isAssigneeColumn ? "w-3/4" : "w-full"
        } h-full focus:outline-none bg-transparent text-sm px-2 pr-9 inline-flex items-center p-1 rounded-full`}
        style={{
          fontFamily: "Arial, sans-serif",
          boxSizing: "border-box",
          backgroundColor: assigneeColor || "transparent", // Only set background color for Assignee column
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
