"use client";

import { AgGridReact } from "ag-grid-react";
import {
  ModuleRegistry,
  AllCommunityModule,
  GridOptions,
} from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { ColDef } from "ag-grid-community";
import React, { useCallback, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import useTheme from "@/hooks/use-theme";
// import { Plus } from 'lucide-react';

ModuleRegistry.registerModules([AllCommunityModule]);

interface RowData {
  id: number;
  name: string;
  notes: string;
  assignee: string;
  status: string;
  attachments: string;
  attachmentSummary: string;
}

export function DataGrid() {
  const [rowData] = useState<RowData[]>([
    {
      id: 1,
      name: "Website Redesign",
      notes: "Complete homepage mockups",
      assignee: "John Smith",
      status: "In Progress",
      attachments: "3 files",
      attachmentSummary: "Design files and wireframes",
    },
    {
      id: 2,
      name: "Mobile App Development",
      notes: "iOS and Android versions",
      assignee: "Sarah Johnson",
      status: "Todo",
      attachments: "1 file",
      attachmentSummary: "Requirements document",
    },
    {
      id: 3,
      name: "Database Migration",
      notes: "Move to new cloud provider",
      assignee: "Mike Chen",
      status: "Done",
      attachments: "5 files",
      attachmentSummary: "Migration scripts and backups",
    },
    {
      id: 4,
      name: "User Authentication",
      notes: "Implement OAuth and 2FA",
      assignee: "Emily Davis",
      status: "In Progress",
      attachments: "2 files",
      attachmentSummary: "Security documentation",
    },
    {
      id: 5,
      name: "API Documentation",
      notes: "Update REST API docs",
      assignee: "David Wilson",
      status: "Todo",
      attachments: "",
      attachmentSummary: "Required field(s) are missing",
    },
    {
      id: 6,
      name: "Performance Testing",
      notes: "Load testing for 10k users",
      assignee: "Lisa Brown",
      status: "In Progress",
      attachments: "4 files",
      attachmentSummary: "Test results and reports",
    },
    {
      id: 7,
      name: "Security Audit",
      notes: "Third-party security review",
      assignee: "Robert Taylor",
      status: "Done",
      attachments: "7 files",
      attachmentSummary: "Audit reports and fixes",
    },
    {
      id: 8,
      name: "Content Management",
      notes: "CMS integration and setup",
      assignee: "Jennifer Lee",
      status: "Todo",
      attachments: "1 file",
      attachmentSummary: "CMS requirements",
    },
    {
      id: 9,
      name: "Email Templates",
      notes: "Design notification emails",
      assignee: "Mark Anderson",
      status: "In Progress",
      attachments: "3 files",
      attachmentSummary: "HTML templates and assets",
    },
    {
      id: 10,
      name: "Analytics Setup",
      notes: "Google Analytics 4 implementation",
      assignee: "Amanda White",
      status: "Done",
      attachments: "2 files",
      attachmentSummary: "Configuration files",
    },
    {
      id: 11,
      name: "Payment Integration",
      notes: "Stripe and PayPal setup",
      assignee: "Chris Martin",
      status: "Todo",
      attachments: "",
      attachmentSummary: "Required field(s) are missing",
    },
    {
      id: 12,
      name: "Social Media Integration",
      notes: "Facebook and Twitter APIs",
      assignee: "Jessica Garcia",
      status: "In Progress",
      attachments: "2 files",
      attachmentSummary: "API documentation",
    },
    {
      id: 13,
      name: "Backup System",
      notes: "Automated daily backups",
      assignee: "Kevin Rodriguez",
      status: "Done",
      attachments: "3 files",
      attachmentSummary: "Backup scripts and logs",
    },
    {
      id: 14,
      name: "User Onboarding",
      notes: "Tutorial and welcome flow",
      assignee: "Michelle Thompson",
      status: "Todo",
      attachments: "1 file",
      attachmentSummary: "User flow diagrams",
    },
    {
      id: 15,
      name: "Search Functionality",
      notes: "Elasticsearch implementation",
      assignee: "Daniel Martinez",
      status: "In Progress",
      attachments: "4 files",
      attachmentSummary: "Search configs and indexes",
    },
    {
      id: 16,
      name: "Notification System",
      notes: "Push and email notifications",
      assignee: "Rachel Clark",
      status: "Todo",
      attachments: "2 files",
      attachmentSummary: "Notification templates",
    },
    {
      id: 17,
      name: "Data Visualization",
      notes: "Charts and dashboard widgets",
      assignee: "Steven Lewis",
      status: "In Progress",
      attachments: "5 files",
      attachmentSummary: "Chart components and data",
    },
    {
      id: 18,
      name: "Internationalization",
      notes: "Multi-language support",
      assignee: "Nicole Walker",
      status: "Todo",
      attachments: "1 file",
      attachmentSummary: "Translation requirements",
    },
    {
      id: 19,
      name: "Error Handling",
      notes: "Global error management",
      assignee: "Brian Hall",
      status: "Done",
      attachments: "3 files",
      attachmentSummary: "Error handling utilities",
    },
    {
      id: 20,
      name: "Code Review Process",
      notes: "Establish review guidelines",
      assignee: "Samantha Young",
      status: "In Progress",
      attachments: "2 files",
      attachmentSummary: "Review templates and guides",
    },
  ]);

  const gridRef = useRef<AgGridReact>(null);

  const columnDefs: ColDef[] = useMemo(
    () => [
      {
        headerName: "",
        field: "id",
        width: 60,
        pinned: "left",
        cellRenderer: (params: any) => (
          <div className="flex items-center justify-center h-full text-sm text-muted-foreground">
            {params.value}
          </div>
        ),
        suppressMenu: true,
        sortable: false,
        resizable: false,
      },
      {
        headerName: "Name",
        field: "name",
        width: 200,
        editable: true,
        headerComponentParams: {
          template:
            '<div class="ag-cell-label-container" role="presentation"><span class="ag-header-icon ag-header-cell-menu-button"></span><div class="ag-cell-label" role="presentation"><span ref="eMenu" class="ag-header-icon ag-header-cell-menu-button"></span><div class="ag-cell-label-container" role="presentation"><span class="ag-header-cell-text" ref="eText">Name</span></div></div></div>',
        },
      },
      {
        headerName: "Notes",
        field: "notes",
        width: 200,
        editable: true,
        headerComponentParams: {
          template:
            '<div class="flex items-center"><span class="mr-2">📝</span>Notes</div>',
        },
      },
      {
        headerName: "Assignee",
        field: "assignee",
        width: 150,
        editable: true,
        headerComponentParams: {
          template:
            '<div class="flex items-center"><span class="mr-2">👤</span>Assignee</div>',
        },
      },
      {
        headerName: "Status",
        field: "status",
        width: 150,
        editable: true,
        headerComponentParams: {
          template:
            '<div class="flex items-center"><span class="mr-2">⚪</span>Status</div>',
        },
      },
      {
        headerName: "Attachments",
        field: "attachments",
        width: 150,
        editable: true,
        headerComponentParams: {
          template:
            '<div class="flex items-center"><span class="mr-2">📎</span>Attachments</div>',
        },
      },
      {
        headerName: "Attachment Summary",
        field: "attachmentSummary",
        width: 200,
        cellRenderer: (params: any) => (
          <div className="text-sm py-2">{params.value}</div>
        ),
        headerComponentParams: {
          template:
            '<div class="flex items-center"><span class="mr-2">🔗</span>Attachment Su...</div>',
        },
      },
    ],
    []
  );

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
  const { theme } = useTheme();
  return (
    <div className="flex-1 flex flex-col">
      <div
        className={` ${
          theme === "dark" ? "ag-theme-alpine-dark" : "ag-theme-alpine"
        } flex-1`}
      >
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          gridOptions={gridOptions}
          headerHeight={36}
          rowHeight={40}
          theme={"legacy"}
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
            {/*<Plus className="mr-2 h-4 w-4" />*/}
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

const EditableCellRenderer = React.memo(function EditableCellRenderer(params: {
  value: string;
  node: {
    rowIndex: string;
    setDataValue: (v1: string, v2: string) => void;
  };
  colDef: {
    field: string;
  };
}) {
  const [value, setValue] = useState(params.value);
  const cellId = `cell-${params.node.rowIndex}-${params.colDef.field}`;
  const hasData = value && value.toString().trim() !== "";

  const onBlur = useCallback(() => {
    params.node.setDataValue(params.colDef.field, value);
  }, [value, params]);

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
        className="w-full h-full focus:outline-none bg-transparent text-sm px-2 pr-9" // Consistent padding-right
        style={{
          fontFamily: "Arial, sans-serif",
          boxSizing: "border-box",
        }}
      />
      {hasData && (
        <div className="absolute top-1 right-2 h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-2">
          <div className="rounded-full transition-colors cursor-pointer">
            {/* <VeltCommentTool
              targetElementId={cellId}
              style={{ width: "18px", height: "18px" }}
            /> */}
          </div>
        </div>
      )}
    </div>
  );
});
